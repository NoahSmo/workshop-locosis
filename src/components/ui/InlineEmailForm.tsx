import { Button } from './Button'

/** Champ email et bouton sur une ligne ; transmet l'adresse à la page `action` (?email=…). */
export function InlineEmailForm({ id, action, submit }: { id: string; action: string; submit: string }) {
  return (
    <form action={action} className="inline-form">
      <label htmlFor={id} className="sr-only">Votre email</label>
      <input id={id} name="email" type="email" placeholder="Votre adresse email" autoComplete="email" />
      <Button variant="accent">{submit}</Button>
    </form>
  )
}
