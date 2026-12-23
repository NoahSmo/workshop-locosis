export type Spec = readonly [label: string, value: string | number | null | undefined | false]

/** Lignes renseignées seulement. */
export const filledSpecs = (rows: readonly Spec[]) => rows.filter(([, v]) => v || v === 0)

/** Fiche « libellé, valeur » ; les lignes vides disparaissent. */
export function SpecList({ rows }: { rows: readonly Spec[] }) {
  return (
    <dl className="specs">
      {filledSpecs(rows).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  )
}
