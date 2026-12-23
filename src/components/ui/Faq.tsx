export type Question = { q: string; a: string }

/** Questions dépliables ; les réponses sont dans la page, donc lues par les moteurs. */
export function Faq({ items }: { items: Question[] }) {
  return (
    <div className="faq">
      {items.map((x) => (
        <details key={x.q}>
          <summary>{x.q}</summary>
          <p>{x.a}</p>
        </details>
      ))}
    </div>
  )
}
