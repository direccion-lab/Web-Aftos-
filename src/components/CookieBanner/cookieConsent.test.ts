import { describe, expect, it, vi } from 'vitest'
import {
  getCookieConsent,
  onCookieConsentChange,
  onOpenCookieSettings,
  openCookieSettings,
  setCookieConsent,
} from './cookieConsent'

const STORAGE_KEY = 'aftos-cookie-consent'

describe('cookieConsent', () => {
  it('guarda la elección y la devuelve', () => {
    setCookieConsent('accepted')
    expect(getCookieConsent()).toBe('accepted')
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}').value).toBe('accepted')
  })

  it('vuelve a preguntar cuando la elección tiene más de un año', () => {
    const twoYearsAgo = Date.now() - 2 * 365 * 24 * 60 * 60 * 1000
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ value: 'rejected', date: twoYearsAgo }))
    expect(getCookieConsent()).not.toBe('rejected')
  })

  it('avisa a quien escucha cuando cambia la elección', () => {
    const listener = vi.fn()
    const stop = onCookieConsentChange(listener)
    setCookieConsent('rejected')
    expect(listener).toHaveBeenCalledWith('rejected')
    stop()
    setCookieConsent('accepted')
    expect(listener).toHaveBeenCalledTimes(1)
  })

  it('avisa cuando se pide abrir la configuración', () => {
    const listener = vi.fn()
    const stop = onOpenCookieSettings(listener)
    openCookieSettings()
    expect(listener).toHaveBeenCalledTimes(1)
    stop()
  })
})
