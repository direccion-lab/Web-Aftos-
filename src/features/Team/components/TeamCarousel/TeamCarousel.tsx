import { ChevronLeft, ChevronRight, Github } from 'lucide-react'
import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SocialIcon } from '@/components/SocialIcons/SocialIcons'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './TeamCarousel.styled'

export interface TeamMemberSocial {
  type: 'github' | 'linkedin' | 'twitter'
  url: string
}

/** Encuadre propio de una foto. Todo en % del hueco de la tarjeta */
interface PhotoFrame {
  /** Ancho de la foto: 100 la ajusta al hueco */
  width: number
  /** Cuánto se desplaza desde la esquina superior izquierda */
  left: number
  top: number
  /** Color de relleno, si la foto no cubre el hueco */
  background?: string
}

const frameStyle = ({ width, left, top }: PhotoFrame): CSSProperties => ({
  width: `${width}%`,
  maxWidth: 'none',
  height: 'auto',
  // Antes de cargar no tiene alto: sin este mínimo quedaría fuera del hueco y el navegador,
  // que espera a que se vea (loading="lazy"), no la cargaría nunca
  minHeight: `${100 - top}%`,
  left: `${left}%`,
  top: `${top}%`,
})

export interface TeamMember {
  id: string
  nameKey: string
  roleKey: string
  bioKey: string
  initials: string
  image?: string
  frame?: PhotoFrame
  socials: TeamMemberSocial[]
}

interface TeamCarouselProps {
  members: TeamMember[]
}

const SOCIALS = {
  twitter: { label: 'X', icon: <SocialIcon network="x" size={26} /> },
  linkedin: { label: 'LinkedIn', icon: <SocialIcon network="linkedin" size={26} /> },
  github: { label: 'GitHub', icon: <Github size={26} /> },
}

export const TeamCarousel = ({ members }: TeamCarouselProps) => {
  const { t } = useTranslation()
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  // Las flechas solo aparecen si hay más tarjetas de las que caben
  const updateArrows = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    updateArrows()
    const el = scrollerRef.current
    el?.addEventListener('scroll', updateArrows, { passive: true })
    window.addEventListener('resize', updateArrows)
    return () => {
      el?.removeEventListener('scroll', updateArrows)
      window.removeEventListener('resize', updateArrows)
    }
  }, [updateArrows])

  const scrollByCards = (direction: 1 | -1) => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <S.Wrapper>
      {canPrev && (
        <S.Arrow
          type="button"
          $side="left"
          aria-label={t(TRANSLATION.TEAM.PREV)}
          onClick={() => scrollByCards(-1)}
        >
          <ChevronLeft size={44} strokeWidth={2.5} />
        </S.Arrow>
      )}

      <S.Scroller ref={scrollerRef}>
        <S.Track>
          {members.map((member) => (
            <S.Card key={member.id}>
              <S.Photo style={{ background: member.frame?.background }}>
                {member.image ? (
                  <img
                    src={member.image}
                    alt={t(member.nameKey)}
                    loading="lazy"
                    style={member.frame && frameStyle(member.frame)}
                  />
                ) : (
                  <S.Initials>{member.initials}</S.Initials>
                )}
              </S.Photo>
              <S.Role>{t(member.roleKey)}</S.Role>
              <S.Body>
                <S.Name>{t(member.nameKey)}</S.Name>
                <S.Line />
                <S.Quote>{t(member.bioKey)}</S.Quote>
                {member.socials.length > 0 && (
                  <S.Socials>
                    {member.socials.map((social) => (
                      <S.SocialLink
                        key={social.type}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t(member.nameKey)}: ${SOCIALS[social.type].label}`}
                      >
                        {SOCIALS[social.type].icon}
                      </S.SocialLink>
                    ))}
                  </S.Socials>
                )}
              </S.Body>
            </S.Card>
          ))}
        </S.Track>
      </S.Scroller>

      {canNext && (
        <S.Arrow
          type="button"
          $side="right"
          aria-label={t(TRANSLATION.TEAM.NEXT)}
          onClick={() => scrollByCards(1)}
        >
          <ChevronRight size={44} strokeWidth={2.5} />
        </S.Arrow>
      )}
    </S.Wrapper>
  )
}
