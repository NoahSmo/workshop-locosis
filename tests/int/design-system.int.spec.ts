import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const root = path.resolve(import.meta.dirname, '../../src')
const files = (dir: string, ext: string) =>
  readdirSync(path.join(root, dir), { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith(ext)).map((f) => path.join(root, dir, f))
const read = (f: string) => readFileSync(f, 'utf8')

const css = files('styles', '.css')
const tokens = read(path.join(root, 'styles/tokens.css'))

/** Rapport de contraste WCAG entre deux jetons hexadécimaux. */
const luminance = (token: string) => {
  const hex = tokens.match(new RegExp(`--${token}: #([0-9a-f]{6});`))?.[1]
  if (!hex) throw new Error(`Jeton --${token} introuvable`)
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Opaque et transparent des dégradés de masque : pas des couleurs de la palette. */
const MASK = ['#000', '#0000']

describe('design system', () => {
  it('garde les couleurs brutes dans tokens.css', () => {
    const offenders = css
      .filter((f) => !f.endsWith('tokens.css'))
      .flatMap((f) => (read(f).replace(/url\("data:[^"]*"\)/g, '').match(/#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch)a?\(/gi) ?? []).filter((m) => !MASK.includes(m)).map((m) => `${path.basename(f)}: ${m}`))
    expect(offenders).toEqual([])
  })

  it('importe chaque feuille de style dans index.css', () => {
    const index = read(path.join(root, 'styles/index.css'))
    const missing = css.map((f) => path.relative(path.join(root, 'styles'), f)).filter((f) => f !== 'index.css' && !index.includes(`./${f}`))
    expect(missing).toEqual([])
  })

  it("n'utilise que des jetons définis", () => {
    const sources = [...css, ...files('components', '.tsx'), ...files('app/(frontend)', '.tsx')].map(read).join('\n')
    const defined = new Set([...sources.matchAll(/(--[\w-]+)['"]?\s*:/g)].map((m) => m[1]))
    // Posés par next/font (layout.tsx).
    for (const v of ['--font-display', '--font-body']) defined.add(v)
    // var(--x, repli) est permis sans définition ; var(--${…}) est calculé.
    const used = [...sources.matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1])
    expect([...new Set(used)].filter((v) => !defined.has(v))).toEqual([])
  })

  it.each([
    ['ink', 'ivory'], ['ink', 'cream'], ['ink-soft', 'ivory'], ['ink-soft', 'cream'],
    ['forest', 'ivory'], ['forest', 'cream'], ['bronze', 'ivory'], ['bronze', 'cream'],
    ['ivory', 'forest'], ['mist', 'forest'], ['gold-light', 'forest'], ['ink', 'ochre'],
    ['error', 'ivory'], ['error', 'paper'],
  ])('texte --%s lisible sur --%s (AA)', (text, background) => {
    expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5)
  })
})
