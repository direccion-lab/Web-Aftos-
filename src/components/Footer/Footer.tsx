import LOGO from '@assets/logo-light.png'
import { ArrowUp, Cookie, Scale, ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import { openCookieSettings } from '@/components/CookieBanner/cookieConsent'
import { SocialIcon, STUDIO_EMAIL, STUDIO_SOCIALS } from '@/components/SocialIcons/SocialIcons'
import { TRANSLATION } from '@/i18n/translations/keys'
import { ROUTES } from '@/router/Routes.type'
import * as S from './Footer.styled'

export const Footer = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const goHome = () => {
    if (pathname === ROUTES.HOME) window.scrollTo({ top: 0, behavior: 'smooth' })
    else navigate(ROUTES.HOME)
  }

  return (
    <S.FooterWrapper>
      <S.Inner>
        <S.TopRow>
          <S.Quote>{t(TRANSLATION.FOOTER.QUOTE)}</S.Quote>
          <S.Copyright>{t(TRANSLATION.FOOTER.COPYRIGHT)}</S.Copyright>
        </S.TopRow>

        <S.BottomRow>
          <S.LogoButton type="button" onClick={goHome} aria-label="Aftos Studio">
            <img src={LOGO} alt="" width={160} height={64} />
          </S.LogoButton>

          <S.Divider />

          <S.Socials>
            {STUDIO_SOCIALS.map((social) => (
              <S.SocialLink
                key={social.network}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <SocialIcon network={social.network} size={32} />
              </S.SocialLink>
            ))}
          </S.Socials>

          <S.Divider />

          <S.Email href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</S.Email>

          <S.Divider />

          <S.LegalLinks>
            <S.LegalLink type="button" onClick={() => navigate(ROUTES.LEGAL_NOTICE)}>
              <Scale size={30} strokeWidth={1.6} />
              {t(TRANSLATION.FOOTER.LEGAL_NOTICE)}
            </S.LegalLink>
            <S.LegalLink type="button" onClick={() => navigate(ROUTES.PRIVACY)}>
              <ShieldCheck size={30} strokeWidth={1.6} />
              {t(TRANSLATION.FOOTER.PRIVACY)}
            </S.LegalLink>
            <S.LegalLink type="button" onClick={openCookieSettings}>
              <Cookie size={30} strokeWidth={1.6} />
              {t(TRANSLATION.FOOTER.LINK_COOKIES)}
            </S.LegalLink>
          </S.LegalLinks>

          <S.Divider />

          <S.TopButton
            type="button"
            aria-label={t(TRANSLATION.FOOTER.BACK_TO_TOP)}
            title={t(TRANSLATION.FOOTER.BACK_TO_TOP)}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUp size={56} strokeWidth={2.4} />
          </S.TopButton>
        </S.BottomRow>
      </S.Inner>
    </S.FooterWrapper>
  )
}
