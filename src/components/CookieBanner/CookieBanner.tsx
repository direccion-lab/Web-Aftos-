import COOKIE from '@assets/cookie.webp'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TRANSLATION } from '@/i18n/translations/keys'
import { ROUTES } from '@/router/Routes.type'
import * as S from './CookieBanner.styled'
import {
  type CookieConsent,
  getCookieConsent,
  onOpenCookieSettings,
  setCookieConsent,
} from './cookieConsent'

export const CookieBanner = () => {
  const { t } = useTranslation()
  const [open, setOpen] = useState(() => getCookieConsent() === null)

  useEffect(() => onOpenCookieSettings(() => setOpen(true)), [])

  if (!open) return null

  const choose = (value: CookieConsent) => {
    setCookieConsent(value)
    setOpen(false)
  }

  return (
    <S.Wrapper aria-labelledby="cookie-banner-title" aria-describedby="cookie-banner-text">
      <S.Bubble>
        <S.Title id="cookie-banner-title">{t(TRANSLATION.COOKIES.TITLE)}</S.Title>
        <S.Text id="cookie-banner-text">
          {t(TRANSLATION.COOKIES.TEXT)}{' '}
          <S.MoreLink to={ROUTES.COOKIES}>{t(TRANSLATION.COOKIES.MORE)}</S.MoreLink>
        </S.Text>
        <S.Actions>
          <S.Button type="button" onClick={() => choose('accepted')}>
            {t(TRANSLATION.COOKIES.ACCEPT)}
          </S.Button>
          <S.Button type="button" onClick={() => choose('rejected')}>
            {t(TRANSLATION.COOKIES.REJECT)}
          </S.Button>
        </S.Actions>
      </S.Bubble>
      <S.Cookie src={COOKIE} alt="" width={206} height={161} />
    </S.Wrapper>
  )
}
