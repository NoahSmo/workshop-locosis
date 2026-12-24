import type { ComponentProps, ReactNode } from 'react'

type Shell = { name: string; label: string; hint?: string; error?: string; optional?: boolean }

/** Relie le champ à son aide et à son erreur pour les lecteurs d'écran. */
const aria = ({ name, hint, error }: Shell) => ({
  id: name,
  name,
  'aria-invalid': error ? (true as const) : undefined,
  'aria-describedby': [hint && `${name}-hint`, error && `${name}-err`].filter(Boolean).join(' ') || undefined,
})

/** Libellé, aide, champ, erreur : la structure commune à tous les champs. L'aide précède le champ, on la lit avant d'écrire. */
function FieldShell({ name, label, hint, error, optional, children }: Shell & { children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}{optional && <> <span className="hint">(facultatif)</span></>}</label>
      {hint && <span className="hint" id={`${name}-hint`}>{hint}</span>}
      {children}
      {error && <span className="err" id={`${name}-err`}>{error}</span>}
    </div>
  )
}

/** Champ sur une ligne : texte, email, téléphone, date (`type`). Images : FileField. */
export function TextField({ label, hint, error, optional, ...input }: Shell & ComponentProps<'input'>) {
  const shell = { name: input.name, label, hint, error, optional }
  return <FieldShell {...shell}><input {...input} required={!optional} {...aria(shell)} /></FieldShell>
}

/** Choix unique, toutes les options visibles. */
export function ChoiceField({ name, label, options, value, onChange, error }: Shell & { options: { value: string; label: string; note?: string }[]; value?: string; onChange: (value: string) => void }) {
  return (
    <fieldset className="field choices" aria-describedby={error && `${name}-err`}>
      <legend>{label}</legend>
      {options.map((o, i) => (
        <label key={o.value} className="choice">
          <input type="radio" id={i ? undefined : name} name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
          <span className="choice__label">{o.label}</span>
          {o.note && <span className="choice__note">{o.note}</span>}
        </label>
      ))}
      {error && <span className="err" id={`${name}-err`}>{error}</span>}
    </fieldset>
  )
}

/** Partie d'un formulaire, avec son titre. */
export function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="form__section">
      <legend>{title}</legend>
      {children}
    </fieldset>
  )
}

export function TextArea({ label, hint, error, optional, ...input }: Shell & ComponentProps<'textarea'>) {
  const shell = { name: input.name, label, hint, error, optional }
  return <FieldShell {...shell}><textarea {...input} required={!optional} {...aria(shell)} /></FieldShell>
}

export function SelectField({ label, hint, error, optional, options, ...input }: Shell & ComponentProps<'select'> & { options: { value: string; label: string }[] }) {
  const shell = { name: input.name, label, hint, error, optional }
  return (
    <FieldShell {...shell}>
      <select {...input} {...aria(shell)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </FieldShell>
  )
}

/** Deux champs côte à côte, empilés sur mobile. */
export function FieldRow({ children }: { children: ReactNode }) {
  return <div className="row2">{children}</div>
}
