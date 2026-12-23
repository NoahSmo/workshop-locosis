import type { Field } from 'payload'

/** Titre et description pour Google ; vides, ils sont composés à partir de la fiche (lib/seo.ts). */
export const seoFields: Field[] = [
  {
    type: 'collapsible',
    label: 'Référencement Google (facultatif)',
    admin: { initCollapsed: true },
    fields: [
      { name: 'metaTitle', type: 'text', label: 'Titre dans Google', maxLength: 70, admin: { description: '60 caractères environ. Vide : composé automatiquement.' } },
      { name: 'metaDescription', type: 'textarea', label: 'Description dans Google', maxLength: 200, admin: { description: '155 caractères environ. Vide : reprend le texte de la fiche.' } },
    ],
  },
]
