import GAME_LOGO from '@assets/afesis-logo.webp'
import {
  Activity,
  Clock,
  Heart,
  type LucideIcon,
  MapPin,
  Puzzle,
  Users,
  Wrench,
  X,
} from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './GameModal.styled'
import { useGridSnap } from './useGridSnap'

interface GameModalProps {
  isOpen: boolean
  onClose: () => void
}

interface Feature {
  Icon: LucideIcon
  titleKey: string
  descKey: string
}

const STEAM_URL = 'https://store.steampowered.com/app/4352080/Afesis_los_cuatro_peldaos/'

const T = TRANSLATION.GAME_MODAL

const TAGS = [T.TAG_1, T.TAG_2, T.TAG_3]

// Dos columnas independientes: cada tarjeta ocupa lo que necesita su texto
const FEATURE_COLUMNS: Feature[][] = [
  [
    { Icon: Activity, titleKey: T.CARE_TITLE, descKey: T.CARE_DESC },
    { Icon: Wrench, titleKey: T.WORK_TITLE, descKey: T.WORK_DESC },
    { Icon: Puzzle, titleKey: T.PUZZLES_TITLE, descKey: T.PUZZLES_DESC },
  ],
  [
    { Icon: MapPin, titleKey: T.EXPLORE_TITLE, descKey: T.EXPLORE_DESC },
    { Icon: Users, titleKey: T.BONDS_TITLE, descKey: T.BONDS_DESC },
    { Icon: Clock, titleKey: T.TIME_TITLE, descKey: T.TIME_DESC },
  ],
]

export const GameModal = ({ isOpen, onClose }: GameModalProps) => {
  const { t, i18n } = useTranslation()
  const scrollRef = useRef<HTMLDivElement>(null)
  useGridSnap(scrollRef, i18n.language)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <S.Overlay $visible={isOpen} onClick={handleOverlayClick}>
      <S.Modal $visible={isOpen} role="dialog" aria-modal="true" aria-label={t(T.TITLE)}>
        <S.CloseButton type="button" onClick={onClose} aria-label={t(T.CLOSE)}>
          <X size={40} strokeWidth={3.6} />
        </S.CloseButton>

        <S.Scroll ref={scrollRef}>
          <S.Hero>
            <S.GameLogo src={GAME_LOGO} alt="" />
            <S.HeroRow>
              <S.Intro>
                <S.Title>{t(T.TITLE)}</S.Title>
                <S.IntroText>{t(T.INTRO)}</S.IntroText>
              </S.Intro>
              <S.Tags>
                {TAGS.map((tag) => (
                  <S.Tag key={tag}>{t(tag)}</S.Tag>
                ))}
              </S.Tags>
            </S.HeroRow>
          </S.Hero>

          <S.Content>
            <S.Section>
              <S.SectionTitle data-cell>{t(T.STORY_TITLE)}</S.SectionTitle>
              <S.StoryCard data-snap="0">
                {t(T.STORY_DESC)
                  .split('\n\n')
                  .map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                <strong>{t(T.STORY_QUESTION)}</strong>
              </S.StoryCard>
            </S.Section>

            <S.Section>
              <S.SectionTitle>{t(T.FEATURES_TITLE)}</S.SectionTitle>
              <S.FeatureColumns>
                {FEATURE_COLUMNS.map((features) => (
                  <S.FeatureColumn key={features[0].titleKey}>
                    {features.map(({ Icon, titleKey, descKey }) => (
                      <S.FeatureCard key={titleKey} data-snap="0.5" data-equal="feature">
                        <S.FeatureTitle>
                          <Icon size={30} strokeWidth={2} aria-hidden="true" />
                          {t(titleKey)}
                        </S.FeatureTitle>
                        <S.FeatureDesc>{t(descKey)}</S.FeatureDesc>
                      </S.FeatureCard>
                    ))}
                  </S.FeatureColumn>
                ))}
              </S.FeatureColumns>
            </S.Section>

            <S.InfoRow>
              <S.InfoItem>
                <dt>{t(T.LANGUAGES_TITLE)}</dt>
                <dd>{t(T.LANGUAGES_LIST)}</dd>
              </S.InfoItem>
              <S.InfoItem>
                <dt>{t(T.AVAILABILITY_TITLE)}</dt>
                <dd>{t(T.AVAILABILITY_DESC)}</dd>
              </S.InfoItem>
              <S.InfoItem>
                <dt>{t(T.DEVELOPER_TITLE)}</dt>
                <dd>Aftos Studio</dd>
              </S.InfoItem>
            </S.InfoRow>

            <S.Wishlist>
              <p>{t(T.WISHLIST_PROMPT)}</p>
              <S.WishlistButton href={STEAM_URL} target="_blank" rel="noopener noreferrer">
                <Heart size={30} fill="currentColor" aria-hidden="true" />
                {t(T.WISHLIST_BUTTON)}
                <Heart size={30} fill="currentColor" aria-hidden="true" />
              </S.WishlistButton>
            </S.Wishlist>
          </S.Content>
        </S.Scroll>
      </S.Modal>
    </S.Overlay>
  )
}
