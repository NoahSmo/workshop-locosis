'use client'
import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button } from './ui/Button'
import { ChoiceField, FieldRow, FormSection, SelectField, TextArea, TextField } from './ui/Field'
import { FileField } from './ui/FileField'

type Errors = Record<string, string[] | undefined>

const TYPES = [
  { value: 'commande', label: 'Commande sur mesure', note: 'Une pièce dessinée pour vous' },
  { value: 'location', label: 'Location', note: 'Un costume déjà réalisé' },
  { value: 'retouche', label: 'Retouche ou réparation', note: 'Une pièce que vous avez déjà' },
  { value: 'autre', label: 'Autre', note: 'Une question, une idée' },
]

/** Libellés repris dans le résumé des erreurs, dans l'ordre du formulaire. */
const LABELS: Record<string, string> = {
  type: 'Type de demande', costume: 'Costume à louer', subject: 'Titre du projet', description: 'Description', references: "Images d'inspiration",
  deadline: 'Date souhaitée', budget: 'Budget indicatif', name: 'Nom', email: 'Email', phone: 'Téléphone',
}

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
  const summaryRef = useRef<HTMLDivElement>(null)
  const sentRef = useRef<HTMLDivElement>(null)
  const invalid = Object.keys(LABELS).filter((k) => errors[k]?.length)

  // Après l'envoi, le focus va au résultat : résumé des erreurs ou confirmation.
  useEffect(() => { if (invalid.length || globalError) summaryRef.current?.focus() }, [errors, globalError]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (state === 'done') sentRef.current?.focus() }, [state])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending'); setErrors({}); setGlobalError('')
    try {
      const res = await fetch('/api/inquiry', { method: 'POST', body: new FormData(e.currentTarget) })
      const json = await res.json()
      if (json.ok) return setState('done')
      setErrors(json.errors ?? {})
      setGlobalError(json.error ?? '')
    } catch {
      setGlobalError("La demande n'est pas partie : connexion interrompue. Vérifiez votre réseau puis renvoyez.")
    }
    setState('idle')
  }

  if (state === 'done')
    return (
      <div className="sent" role="status" tabIndex={-1} ref={sentRef}>
        <h2>Demande envoyée</h2>
        <p>Un accusé de réception vient de partir vers votre adresse email. Je vous réponds sous quelques jours.</p>
      </div>
    )

  const err = (k: string) => errors[k]?.[0]

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-busy={state === 'sending'}>
      {(invalid.length > 0 || globalError) && (
        <div className="form__errors" role="alert" tabIndex={-1} ref={summaryRef}>
          {globalError ? <p>{globalError}</p> : (
            <>
              <p>{invalid.length > 1 ? `${invalid.length} champs sont à corriger` : 'Un champ est à corriger'}</p>
              <ul>{invalid.map((k) => <li key={k}><a href={`#${k}`} onClick={(e) => { e.preventDefault(); document.getElementById(k)?.focus() }}>{LABELS[k]}</a></li>)}</ul>
            </>
          )}
        </div>
      )}
      <FormSection title="Votre projet">
        <ChoiceField name="type" label="Type de demande" options={TYPES} value={type} onChange={setType} error={err('type')} />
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
        <FileField name="references" label="Images d'inspiration" error={err('references')} />
      </FormSection>
      <FormSection title="Délai et budget">
        <FieldRow>
          <TextField name="deadline" label="Date souhaitée" optional type="date" error={err('deadline')} />
          <TextField name="budget" label="Budget indicatif" optional error={err('budget')} />
        </FieldRow>
      </FormSection>
      <FormSection title="Vos coordonnées">
        <TextField name="name" label="Nom" autoComplete="name" error={err('name')} />
        <FieldRow>
          <TextField name="email" label="Email" type="email" autoComplete="email" defaultValue={defaultEmail} error={err('email')} />
          <TextField name="phone" label="Téléphone" optional type="tel" autoComplete="tel" error={err('phone')} />
        </FieldRow>
      </FormSection>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form__end">
        <Button disabled={state === 'sending'}>{state === 'sending' ? 'Envoi en cours' : 'Envoyer la demande'}</Button>
        <p className="form__note">Ces informations servent uniquement à répondre à votre demande. <Link href="/mentions-legales#donnees">Vos données</Link></p>
      </div>
    </form>
  )
}
