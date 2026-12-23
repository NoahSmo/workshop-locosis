import type { ComponentProps, ReactNode } from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'

/** Texte suivi : contenu riche de l'admin (`data`) ou JSX. `narrow` limite la longueur de ligne. */
export function Prose({ data, children, narrow = false }: { data?: ComponentProps<typeof RichText>['data'] | null; children?: ReactNode; narrow?: boolean }) {
  return (
    <div className={`prose${narrow ? ' prose--narrow' : ''}`}>
      {/* Sans conteneur : les paragraphes sont enfants directs de .prose, qui règle leur espacement. */}
      {data ? <RichText data={data} disableContainer /> : children}
    </div>
  )
}
