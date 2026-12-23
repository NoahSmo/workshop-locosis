/** Titre de section encadré de volutes. `small` : aligné à gauche, dans une colonne de texte. */
export function OrnateTitle({ children, small = false }: { children: string; small?: boolean }) {
  return <h2 className={`title-orn ${small ? 'title-orn--small' : 'center'}`}>{children}</h2>
}
