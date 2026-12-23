export type Step = { title: string; text: string; note?: string }

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

/** Étapes numérotées en chiffres romains (huit au plus). */
export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={s.title}>
          <span className="steps__num" aria-hidden="true">{ROMAN[i]}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            {s.note && <p className="steps__note">{s.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
