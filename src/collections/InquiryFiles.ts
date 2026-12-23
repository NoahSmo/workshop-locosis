import type { CollectionConfig } from 'payload'
import { isAdmin } from '../lib/access'

/**
 * Photos envoyées par les clients. Séparées des médias du site : fiche et fichier ne sont lisibles
 * qu'une fois connecté à l'admin, et le dossier de stockage est distinct.
 */
export const InquiryFiles: CollectionConfig = {
  slug: 'inquiry-files',
  labels: { singular: 'Photo de client', plural: 'Photos de clients' },
  admin: { group: 'CRM', description: "Images jointes aux demandes. Privées : elles n'apparaissent jamais sur le site." },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [{ name: 'alt', type: 'text', label: 'Description', required: true }],
  upload: {
    staticDir: process.env.PRIVATE_MEDIA_DIR || 'media-private',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    imageSizes: [{ name: 'thumb', width: 480, height: undefined }],
    adminThumbnail: 'thumb',
  },
}
