'use client'
import { useEffect, useRef, useState } from 'react'

const MAX_FILES = 3
const MAX_BYTES = 5 * 1024 * 1024
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

type Picked = { file: File; url: string }

/** Dépôt d'images avec aperçus. Mêmes limites que /api/inquiry, signalées dès le choix. Le champ natif couvre la zone : clic, clavier et glisser-déposer. */
export function FileField({ name, label, error }: { name: string; label: string; error?: string }) {
  const input = useRef<HTMLInputElement>(null)
  const [picked, setPicked] = useState<Picked[]>([])
  const [refused, setRefused] = useState('')
  const latest = useRef(picked)
  useEffect(() => { latest.current = picked }, [picked])
  useEffect(() => () => latest.current.forEach((p) => URL.revokeObjectURL(p.url)), [])

  /** Le champ natif reste la source de l'envoi : on y réécrit la liste retenue. */
  function keep(next: Picked[]) {
    const list = new DataTransfer()
    next.forEach((p) => list.items.add(p.file))
    if (input.current) input.current.files = list.files
    setPicked(next)
  }

  function add(files: File[]) {
    const fresh = files.filter((f) => !picked.some((p) => p.file.name === f.name && p.file.size === f.size))
    const valid = fresh.filter((f) => TYPES.includes(f.type) && f.size <= MAX_BYTES)
    const room = valid.slice(0, MAX_FILES - picked.length)
    setRefused(
      valid.length < fresh.length ? 'Images JPEG, PNG, WebP ou GIF de 5 Mo maximum. Les autres fichiers ont été écartés.'
      : room.length < valid.length ? '3 images maximum. Retirez-en une pour en ajouter une autre.'
      : '')
    keep([...picked, ...room.map((file) => ({ file, url: URL.createObjectURL(file) }))])
  }

  function remove(p: Picked) {
    URL.revokeObjectURL(p.url)
    setRefused('')
    keep(picked.filter((x) => x !== p))
    input.current?.focus()
  }

  const message = refused || error
  return (
    <div className="field">
      <label htmlFor={name}>{label} <span className="hint">(facultatif)</span></label>
      <div className="drop">
        <input
          ref={input} id={name} name={name} type="file" multiple accept={TYPES.join(',')}
          aria-invalid={message ? true : undefined}
          aria-describedby={`${name}-hint${message ? ` ${name}-err` : ''}`}
          onChange={(e) => add([...(e.target.files ?? [])])}
        />
        <span className="drop__action" aria-hidden="true">Choisir des images</span>
        <span className="hint" id={`${name}-hint`}>ou les déposer ici. 3 maximum, 5 Mo chacune</span>
      </div>
      {picked.length > 0 && (
        <ul className="drop__list">
          {picked.map((p) => (
            <li key={p.url}>
              {/* eslint-disable-next-line @next/next/no-img-element -- aperçu local (blob:), rien à optimiser */}
              <img src={p.url} alt="" />
              <span>{p.file.name}</span>
              <button type="button" onClick={() => remove(p)} aria-label={`Retirer ${p.file.name}`}>Retirer</button>
            </li>
          ))}
        </ul>
      )}
      {message && <span className="err" id={`${name}-err`} role="alert">{message}</span>}
    </div>
  )
}
