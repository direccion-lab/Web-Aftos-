// Guarda la elección del aviso de cookies y avisa cuando cambia.
//
// Hoy la web no usa ningún contador de visitas. Cuando añadáis uno (Google
// Analytics, Plausible...), cargadlo solo si getCookieConsent() devuelve
// 'accepted', y usad onCookieConsentChange() para cargarlo o pararlo cuando
// la persona cambie de opinión desde el enlace del pie de página.

export type CookieConsent = 'accepted' | 'rejected'

const STORAGE_KEY = 'aftos-cookie-consent'
const CHANGE_EVENT = 'aftos:cookie-consent'
const OPEN_EVENT = 'aftos:cookie-settings'
// Se vuelve a preguntar pasado un año
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000

// Copia en memoria por si el navegador no deja guardar nada
let memory: CookieConsent | null = null

const isConsent = (value: unknown): value is CookieConsent =>
  value === 'accepted' || value === 'rejected'

// null: no hay elección guardada (o caducó); undefined: el navegador no deja leer
const readStored = (): CookieConsent | null | undefined => {
  let raw: string | null
  try {
    raw = localStorage.getItem(STORAGE_KEY)
  } catch {
    return undefined
  }
  if (!raw) return null
  try {
    const { value, date } = JSON.parse(raw)
    if (isConsent(value) && typeof date === 'number' && Date.now() - date < MAX_AGE_MS) {
      return value
    }
  } catch {
    // valor estropeado: se vuelve a preguntar
  }
  return null
}

export const getCookieConsent = (): CookieConsent | null => {
  const stored = readStored()
  return stored === undefined ? memory : stored
}

export const setCookieConsent = (value: CookieConsent) => {
  memory = value
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ value, date: Date.now() }))
  } catch {
    // sin acceso al almacenamiento: vale para esta visita
  }
  window.dispatchEvent(new CustomEvent<CookieConsent>(CHANGE_EVENT, { detail: value }))
}

export const onCookieConsentChange = (listener: (value: CookieConsent) => void) => {
  const handler = (event: Event) => listener((event as CustomEvent<CookieConsent>).detail)
  window.addEventListener(CHANGE_EVENT, handler)
  return () => window.removeEventListener(CHANGE_EVENT, handler)
}

// Vuelve a mostrar el aviso (enlace "Configurar cookies" del pie)
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT))

export const onOpenCookieSettings = (listener: () => void) => {
  window.addEventListener(OPEN_EVENT, listener)
  return () => window.removeEventListener(OPEN_EVENT, listener)
}
