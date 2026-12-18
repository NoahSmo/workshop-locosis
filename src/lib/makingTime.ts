import type { Field } from 'payload'

/** Temps de réalisation d'un costume : une durée (nombre + unité) ou une période (du / au). Partagé par les réalisations et le catalogue. */
export const makingTimeFields: Field[] = [
  {
    name: 'makingMode',
    type: 'radio',
    label: 'Temps de réalisation',
    options: [
      { label: 'Non renseigné', value: 'none' },
      { label: 'Durée', value: 'duration' },
      { label: 'Période', value: 'period' },
    ],
    defaultValue: 'none',
    admin: { layout: 'horizontal' },
  },
  {
    type: 'row',
    admin: { condition: (data) => data?.makingMode === 'duration' },
    fields: [
      { name: 'makingAmount', type: 'number', label: 'Durée', min: 1, admin: { width: '50%' } },
      { name: 'makingUnit', type: 'select', label: 'Unité', defaultValue: 'weeks', admin: { width: '50%' }, options: [
        { label: 'Heures', value: 'hours' },
        { label: 'Jours', value: 'days' },
        { label: 'Semaines', value: 'weeks' },
        { label: 'Mois', value: 'months' },
      ] },
    ],
  },
  {
    type: 'row',
    admin: { condition: (data) => data?.makingMode === 'period' },
    fields: [
      { name: 'makingStart', type: 'date', label: 'Du', admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' } } },
      {
        name: 'makingEnd',
        type: 'date',
        label: 'Au',
        validate: (value: unknown, { siblingData }: { siblingData: { makingStart?: string | null } }) =>
          !value || !siblingData.makingStart || new Date(value as string) >= new Date(siblingData.makingStart) || 'La date de fin doit suivre la date de début.',
        admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' } },
      },
    ],
  },
]
