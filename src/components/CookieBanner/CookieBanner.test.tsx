import { act, fireEvent, render, screen } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { MemoryRouter } from 'react-router-dom'
import { beforeAll, describe, expect, it } from 'vitest'
import i18n from '@/i18n/config'
import { CookieBanner } from './CookieBanner'
import { getCookieConsent, openCookieSettings } from './cookieConsent'

const renderBanner = () =>
  render(
    <I18nextProvider i18n={i18n}>
      <MemoryRouter>
        <CookieBanner />
      </MemoryRouter>
    </I18nextProvider>
  )

describe('CookieBanner', () => {
  beforeAll(async () => {
    await i18n.changeLanguage('es')
  })

  it('muestra el aviso con los dos botones', () => {
    renderBanner()
    expect(screen.getByText('Esta galleta necesita tu aprobación.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ñam, acepto' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'No, gracias' })).toBeInTheDocument()
  })

  it('se cierra y recuerda la elección al rechazar', () => {
    renderBanner()
    fireEvent.click(screen.getByRole('button', { name: 'No, gracias' }))
    expect(screen.queryByText('Esta galleta necesita tu aprobación.')).not.toBeInTheDocument()
    expect(getCookieConsent()).toBe('rejected')
  })

  it('enlaza a la política de cookies', () => {
    renderBanner()
    expect(screen.getByRole('link', { name: 'Más información' })).toHaveAttribute(
      'href',
      '/cookies'
    )
  })

  it('no sale si ya se eligió, y vuelve con "Cambiar mi elección"', () => {
    renderBanner()
    fireEvent.click(screen.getByRole('button', { name: 'Ñam, acepto' }))
    expect(getCookieConsent()).toBe('accepted')
    expect(screen.queryByRole('button', { name: 'Ñam, acepto' })).not.toBeInTheDocument()

    act(() => openCookieSettings())
    expect(screen.getByRole('button', { name: 'Ñam, acepto' })).toBeInTheDocument()
  })
})
