import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { PillTitle } from '@/components/SectionTitle/SectionTitle'
import { TRANSLATION } from '@/i18n/translations/keys'
import { ROUTES } from '@/router/Routes.type'
import { CookieDetails } from './CookieDetails'
import * as S from './LegalPage.styled'

const PAGES = {
  notice: { titleKey: TRANSLATION.LEGAL.NOTICE_TITLE, bodyKey: TRANSLATION.LEGAL.NOTICE_BODY },
  privacy: { titleKey: TRANSLATION.LEGAL.PRIVACY_TITLE, bodyKey: TRANSLATION.LEGAL.PRIVACY_BODY },
  cookies: { titleKey: TRANSLATION.LEGAL.COOKIES_TITLE, bodyKey: TRANSLATION.LEGAL.COOKIES_BODY },
} as const

interface LegalPageProps {
  kind: keyof typeof PAGES
}

// Aviso legal, Privacidad y Cookies: el texto está en los archivos de idiomas (legal.*).
// Una línea en blanco en el texto separa los párrafos.
export const LegalPage = ({ kind }: LegalPageProps) => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const page = PAGES[kind]

  useEffect(() => {
    if (kind) window.scrollTo({ top: 0 })
  }, [kind])
  const paragraphs = t(page.bodyKey)
    .split(/\n\s*\n/)
    .map((text) => text.trim())
    .filter(Boolean)

  return (
    <S.Page>
      <PillTitle as="h1">{t(page.titleKey)}</PillTitle>
      <S.Card>
        {paragraphs.map((text) => (
          <S.Paragraph key={text}>{text}</S.Paragraph>
        ))}
        {kind === 'cookies' && <CookieDetails />}
      </S.Card>
      <S.BackButton type="button" onClick={() => navigate(ROUTES.HOME)}>
        {t(TRANSLATION.LEGAL.BACK)}
      </S.BackButton>
    </S.Page>
  )
}
