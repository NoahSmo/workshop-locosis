/** État de location d'un costume, d'après la case « Disponible » et la date de retour saisies dans l'admin. */
export function availability(available: boolean | null | undefined, availableFrom: string | null | undefined, now = new Date()) {
  if (available !== false) return { free: true, label: 'Disponible' }
  if (!availableFrom) return { free: false, label: 'Déjà loué' }
  const from = new Date(availableFrom)
  // Date de retour passée : le costume redevient disponible sans repasser par l'admin.
  if (from.toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' }) <= now.toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' })) {
    return { free: true, label: 'Disponible' }
  }
  return { free: false, label: `Disponible à partir du ${day(availableFrom)}` }
}

const UNITS: Record<string, [string, string]> = { hours: ['heure', 'heures'], days: ['jour', 'jours'], weeks: ['semaine', 'semaines'], months: ['mois', 'mois'] }
const day = (d: string) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' })

/** Mois de réalisation, ex. « mars 2026 ». */
export function madeOnLabel(madeOn: string | null | undefined) {
  return madeOn ? new Date(madeOn).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric', timeZone: 'Europe/Paris' }) : null
}

/** Temps de réalisation saisi dans l'admin : une durée (« 3 semaines ») ou une période (« du 2 février 2026 au 20 mars 2026 »). */
export function makingTimeLabel(c: {
  makingMode?: string | null
  makingAmount?: number | null
  makingUnit?: string | null
  makingStart?: string | null
  makingEnd?: string | null
}) {
  if (c.makingMode === 'duration' && c.makingAmount && c.makingUnit && UNITS[c.makingUnit]) {
    return `${c.makingAmount} ${UNITS[c.makingUnit][c.makingAmount > 1 ? 1 : 0]}`
  }
  if (c.makingMode === 'period') {
    if (c.makingStart && c.makingEnd) return `Du ${day(c.makingStart)} au ${day(c.makingEnd)}`
    if (c.makingStart) return `Depuis le ${day(c.makingStart)}`
    if (c.makingEnd) return `Jusqu'au ${day(c.makingEnd)}`
  }
  return null
}
