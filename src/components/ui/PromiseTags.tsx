import { Emblem, type EmblemName } from '@/components/ornaments'

export type PromiseTag = { icon: EmblemName; label: string; text: string }

/** Trois engagements, en étiquettes de vêtement pendues à une tringle. */
export function PromiseTags({ tags }: { tags: readonly PromiseTag[] }) {
  return (
    <ul className="promises">
      {tags.map((t) => (
        <li key={t.label}>
          <div className="tag">
            <svg className="tag__shape" viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true">
              <path d="M22 .5H78L99.5 18V139.5H.5V18Z" className="tag__edge" />
              <path d="M23.6 5H76.4L95 20.2V135H5V20.2Z" className="tag__stitch" />
            </svg>
            <Emblem name={t.icon} />
            <span className="tag__label">{t.label}</span>
            <span className="tag__text">{t.text}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}
