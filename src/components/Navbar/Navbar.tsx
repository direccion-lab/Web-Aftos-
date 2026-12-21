import LOGO from '@assets/logo-light.png'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import { Flag, type FlagCode } from '@/components/Flag/Flag'
import { TRANSLATION } from '@/i18n/translations/keys'
import { ROUTES, SECTION_IDS } from '@/router/Routes.type'
import * as S from './Navbar.styled'

const NAV_ITEMS = [
  { labelKey: TRANSLATION.NAV.ABOUT, sectionId: SECTION_IDS.ABOUT },
  { labelKey: TRANSLATION.NAV.GAMES, sectionId: SECTION_IDS.GAMES },
  { labelKey: TRANSLATION.NAV.CONTACT, sectionId: SECTION_IDS.CONTACT },
]

// Cada idioma se muestra con su propio nombre y su bandera
const LANGUAGES: { code: string; label: string; flag: FlagCode }[] = [
  { code: 'es', label: 'Español', flag: 'es' },
  { code: 'en', label: 'English', flag: 'gb' },
  { code: 'ru', label: 'Русский', flag: 'ru' },
]

const scrollToSection = (sectionId: string) => {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export const Navbar = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { t, i18n } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)

  const isHome = pathname === '/' || pathname === ROUTES.HOME
  const current = LANGUAGES.find((l) => i18n.language?.startsWith(l.code)) ?? LANGUAGES[0]

  useEffect(() => {
    if (!langOpen) return
    const onPointer = (event: MouseEvent) => {
      if (!langRef.current?.contains(event.target as Node)) setLangOpen(false)
    }
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setLangOpen(false)
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [langOpen])

  const goToSection = (sectionId: string) => {
    setMenuOpen(false)
    if (isHome) scrollToSection(sectionId)
    else {
      navigate(ROUTES.HOME)
      setTimeout(() => scrollToSection(sectionId), 100)
    }
  }

  const goHome = () => {
    setMenuOpen(false)
    if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' })
    else navigate(ROUTES.HOME)
  }

  const chooseLanguage = (code: string) => {
    i18n.changeLanguage(code)
    setLangOpen(false)
    setMenuOpen(false)
  }

  return (
    <S.NavWrapper>
      <S.Nav aria-label={t(TRANSLATION.NAV.HOME)}>
        <S.LogoButton type="button" onClick={goHome}>
          <img src={LOGO} alt="Aftos Studio" width={100} height={40} />
        </S.LogoButton>

        <S.Links>
          {NAV_ITEMS.map((item) => (
            <S.NavLink
              key={item.sectionId}
              type="button"
              onClick={() => goToSection(item.sectionId)}
            >
              {t(item.labelKey)}
            </S.NavLink>
          ))}
        </S.Links>

        <S.Right>
          <S.LangWrapper ref={langRef}>
            <S.LangButton
              type="button"
              aria-expanded={langOpen}
              onClick={() => setLangOpen((open) => !open)}
            >
              <Flag code={current.flag} />
              {current.label}
            </S.LangButton>
            {langOpen && (
              <S.LangMenu>
                {LANGUAGES.map((lang) => (
                  <S.LangOption
                    key={lang.code}
                    type="button"
                    lang={lang.code}
                    aria-pressed={lang.code === current.code}
                    onClick={() => chooseLanguage(lang.code)}
                  >
                    <Flag code={lang.flag} />
                    {lang.label}
                  </S.LangOption>
                ))}
              </S.LangMenu>
            )}
          </S.LangWrapper>

          <S.MenuButton
            type="button"
            aria-expanded={menuOpen}
            aria-label={t(TRANSLATION.NAV.MENU)}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </S.MenuButton>
        </S.Right>
      </S.Nav>

      {menuOpen && (
        <S.MobileMenu>
          {NAV_ITEMS.map((item) => (
            <S.MobileLink
              key={item.sectionId}
              type="button"
              onClick={() => goToSection(item.sectionId)}
            >
              {t(item.labelKey)}
            </S.MobileLink>
          ))}
        </S.MobileMenu>
      )}
    </S.NavWrapper>
  )
}
