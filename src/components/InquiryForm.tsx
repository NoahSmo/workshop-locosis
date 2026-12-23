'use client'
import Link from 'next/link'
import { useRef, useState, type FormEvent } from 'react'
import { Button } from './ui/Button'
import { FieldRow, SelectField, TextArea, TextField } from './ui/Field'

type Errors = Record<string, string[] | undefined>

const TYPES = [
  { value: 'commande', label: 'Commande sur mesure' },
  { value: 'location', label: 'Location' },
  { value: 'retouche', label: 'Retouche ou réparation' },
  { value: 'autre', label: 'Autre' },
]

type Props = {
  defaultType?: string
  defaultEmail?: string
  /** Costumes du catalogue, proposés quand la demande est une location. */
  costumes?: { slug: string; name: string }[]
  defaultCostume?: string
}

export function InquiryForm({ defaultType, defaultEmail, costumes = [], defaultCostume = '' }: Props) {
  const [type, setType] = useState(TYPES.some((t) => t.value === defaultType) ? defaultType : 'commande')
  const chosen = costumes.find((c) => c.slug === defaultCostume)
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const [globalError, setGlobalError] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending'); setErrors({}); setGlobalError('')
    try {
      const res = await fetch('/api/inquiry', { method: 'POST', body: new FormData(e.currentTarget) })
      const json = await res.json()
      if (json.ok) return setState('done')
      const errs: Errors = json.errors ?? {}
      setErrors(errs)
      setGlobalError(json.error ?? '')
      // Ramène le focus sur le premier champ à corriger.
      const first = Object.keys(errs)[0]
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    } catch {
      setGlobalError("La demande n'est pas partie : connexion interrompue. Vérifiez votre réseau puis renvoyez.")
    }
    setState('idle')
  }

  if (state === 'done')
    return (
      <div className="sent" role="status">
        <h2>Demande envoyée</h2>
        <p>Un accusé de réception vient de partir vers votre adresse email. Je vous réponds sous quelques jours.</p>
      </div>
    )

  const err = (k: string) => errors[k]?.[0]

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      <FieldRow>
        <TextField name="name" label="Nom" autoComplete="name" error={err('name')} />
        <TextField name="email" label="Email" type="email" autoComplete="email" defaultValue={defaultEmail} error={err('email')} />
      </FieldRow>
      <FieldRow>
        <TextField name="phone" label="Téléphone" optional type="tel" autoComplete="tel" error={err('phone')} />
        <SelectField name="type" label="Type de demande" options={TYPES} value={type} onChange={(e) => setType(e.target.value)} error={err('type')} />
      </FieldRow>
      {type === 'location' && costumes.length > 0 && (
        <SelectField
          name="costume"
          label="Costume à louer"
          options={[{ value: '', label: 'Je ne sais pas encore' }, ...costumes.map((c) => ({ value: c.slug, label: c.name }))]}
          defaultValue={chosen?.slug ?? ''}
          error={err('costume')}
        />
      )}
      <TextField name="subject" label="Titre du projet" defaultValue={chosen && `Location : ${chosen.name}`} hint="Par exemple : robe médiévale pour un mariage" error={err('subject')} />
      <TextArea name="description" label="Description" hint="Époque, usage, tailles, couleurs, inspirations" error={err('description')} />
      <FieldRow>
        <TextField name="deadline" label="Date souhaitée" optional type="date" error={err('deadline')} />
        <TextField name="budget" label="Budget indicatif" optional error={err('budget')} />
      </FieldRow>
      <TextField name="references" label="Images d'inspiration" optional type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hint="3 images maximum, 5 Mo chacune" error={err('references')} />
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="form__note">Ces informations servent uniquement à répondre à votre demande. <Link href="/mentions-legales#donnees">Vos données</Link></p>
      {globalError && <p className="err" role="alert">{globalError}</p>}
      <div><Button disabled={state === 'sending'}>{state === 'sending' ? 'Envoi en cours' : 'Envoyer la demande'}</Button></div>
    </form>
  )
}
