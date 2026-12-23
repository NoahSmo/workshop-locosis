type Rule = { max: number; windowMs: number }

const HOUR = 60 * 60 * 1000
/** Demandes valides : ce sont elles qui créent une fiche et envoient des emails. */
export const SUBMISSIONS: Rule = { max: 5, windowMs: HOUR }
/** Toutes les tentatives, erreurs de saisie comprises : large, seulement contre les robots. */
export const ATTEMPTS: Rule = { max: 60, windowMs: HOUR }

const hits = new Map<string, number[]>()

/** Limiteur en mémoire (1 instance suffit sur le VPS). */
export function rateLimit(key: string, { max, windowMs }: Rule, now = Date.now()) {
  // Oublie les visiteurs partis, pour ne pas garder leurs adresses ni grossir sans fin.
  if (hits.size > 1000) for (const [k, t] of hits) if (now - t[t.length - 1] >= HOUR) hits.delete(k)
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= max) return false
  hits.set(key, [...recent, now])
  return true
}

/**
 * Adresse du visiteur. X-Real-IP est écrit par nginx (deploy/nginx.conf) et remplace ce que le client envoie ;
 * le début de X-Forwarded-For, lui, est librement falsifiable : seule sa dernière valeur vient de nginx.
 */
export function clientIp(headers: Headers) {
  return headers.get('x-real-ip')?.trim() || headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() || 'local'
}
