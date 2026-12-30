import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  type CookieConsent,
  getCookieConsent,
  onCookieConsentChange,
  openCookieSettings,
} from '@/components/CookieBanner/cookieConsent'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './LegalModal.styled'

const STATUS_KEYS: Record<CookieConsent | 'none', string> = {
  accepted: TRANSLATION.LEGAL.COOKIES_STATUS_ACCEPTED,
  rejected: TRANSLATION.LEGAL.COOKIES_STATUS_REJECTED,
  none: TRANSLATION.LEGAL.COOKIES_STATUS_NONE,
}

// Lo que la web guarda en el navegador. Si añadís un contador de visitas,
// añadid aquí sus cookies con su nombre, para qué sirven y cuánto duran.
const STORED_ITEMS = [
  {
    name: 'aftos-cookie-consent',
    purposeKey: TRANSLATION.LEGAL.COOKIES_CONSENT_PURPOSE,
    durationKey: TRANSLATION.LEGAL.COOKIES_CONSENT_DURATION,
  },
]

export const CookieDetails = () => {
  const { t } = useTranslation()
  const [consent, setConsent] = useState(getCookieConsent)

  useEffect(() => onCookieConsentChange(setConsent), [])

  return (
    <>
      <S.Subheading>{t(TRANSLATION.LEGAL.COOKIES_TABLE_TITLE)}</S.Subheading>
      <S.TableWrapper>
        <S.Table>
          <thead>
            <tr>
              <th scope="col">{t(TRANSLATION.LEGAL.COOKIES_COL_NAME)}</th>
              <th scope="col">{t(TRANSLATION.LEGAL.COOKIES_COL_PURPOSE)}</th>
              <th scope="col">{t(TRANSLATION.LEGAL.COOKIES_COL_DURATION)}</th>
            </tr>
          </thead>
          <tbody>
            {STORED_ITEMS.map((item) => (
              <tr key={item.name}>
                <td>
                  <code>{item.name}</code>
                </td>
                <td>{t(item.purposeKey)}</td>
                <td>{t(item.durationKey)}</td>
              </tr>
            ))}
          </tbody>
        </S.Table>
      </S.TableWrapper>

      <S.Choice>
        <S.ChoiceText aria-live="polite">
          <strong>{t(TRANSLATION.LEGAL.COOKIES_STATUS_LABEL)}</strong>{' '}
          {t(STATUS_KEYS[consent ?? 'none'])}
        </S.ChoiceText>
        <S.ChoiceButton type="button" onClick={openCookieSettings}>
          {t(TRANSLATION.LEGAL.COOKIES_CHANGE)}
        </S.ChoiceButton>
      </S.Choice>
    </>
  )
}
