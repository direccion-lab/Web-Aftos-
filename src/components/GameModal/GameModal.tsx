import GAME_LOGO from '@assets/afesis-logo.webp'
import DIMAS from '@assets/story-dimas.webp'
import {
  Activity,
  Clock,
  Heart,
  type LucideIcon,
  MapPin,
  Puzzle,
  Users,
  Wrench,
} from 'lucide-react'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Modal } from '@/components/Modal/Modal'
import { GridTitle } from '@/components/Modal/Modal.styled'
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
  order: number
}

const STEAM_URL = 'https://store.steampowered.com/app/4352080/Afesis_los_cuatro_peldaos/'

const T = TRANSLATION.GAME_MODAL

const TAGS = [T.TAG_1, T.TAG_2, T.TAG_3]

// En el móvil la descripción sigue al título tras dos puntos
const lowerFirst = (text: string) => text.charAt(0).toLocaleLowerCase() + text.slice(1)

// `order` es el puesto en la lista del móvil.
// Dos columnas independientes: cada tarjeta ocupa lo que necesita su texto
const FEATURE_COLUMNS: Feature[][] = [
  [
    { Icon: Activity, titleKey: T.CARE_TITLE, descKey: T.CARE_DESC, order: 6 },
    { Icon: Wrench, titleKey: T.WORK_TITLE, descKey: T.WORK_DESC, order: 3 },
    { Icon: Puzzle, titleKey: T.PUZZLES_TITLE, descKey: T.PUZZLES_DESC, order: 4 },
  ],
  [
    { Icon: MapPin, titleKey: T.EXPLORE_TITLE, descKey: T.EXPLORE_DESC, order: 1 },
    { Icon: Users, titleKey: T.BONDS_TITLE, descKey: T.BONDS_DESC, order: 2 },
    { Icon: Clock, titleKey: T.TIME_TITLE, descKey: T.TIME_DESC, order: 5 },
  ],
]

export const GameModal = ({ isOpen, onClose }: GameModalProps) => {
  const { t, i18n } = useTranslation()
  const scrollRef = useRef<HTMLDivElement>(null)
  useGridSnap(scrollRef, i18n.language)

  return (
    <Modal isOpen={isOpen} onClose={onClose} label={t(T.TITLE)} scrollRef={scrollRef}>
      <S.Hero>
        <S.GameLogo src={GAME_LOGO} alt="" />
        <S.HeroInfo>
          <S.Title>{t(T.TITLE)}</S.Title>
          <S.HeroRow>
            <S.IntroText>{t(T.INTRO)}</S.IntroText>
            <S.Tags>
              {TAGS.map((tag) => (
                <S.Tag key={tag}>{t(tag)}</S.Tag>
              ))}
            </S.Tags>
          </S.HeroRow>
        </S.HeroInfo>
      </S.Hero>

      <S.Body>
        <S.Section>
          <S.StoryTitle>
            <GridTitle>{t(T.STORY_TITLE)}</GridTitle>
          </S.StoryTitle>
          <S.StoryNote data-snap="0">
            <S.StoryHead>
              <S.StoryPhoto>
                <img src={DIMAS} alt="" width={700} height={686} />
                <S.PhotoName>Dimas</S.PhotoName>
              </S.StoryPhoto>
              <S.StoryHeading>
                <h3>{t(T.STORY_TITLE)}</h3>
                <span>{t(T.STORY_CHARACTER)}</span>
              </S.StoryHeading>
            </S.StoryHead>
            {t(T.STORY_DESC)
              .split('\n\n')
              .map((text) => (
                <p key={text}>{text}</p>
              ))}
            <S.StoryQuestion>{t(T.STORY_QUESTION)}</S.StoryQuestion>
          </S.StoryNote>
        </S.Section>

        <S.Section>
          <GridTitle data-cell>{t(T.FEATURES_TITLE)}</GridTitle>
          <S.FeatureColumns data-snap-group>
            {FEATURE_COLUMNS.map((features) => (
              <S.FeatureColumn key={features[0].titleKey}>
                {features.map(({ Icon, titleKey, descKey, order }) => (
                  <S.FeatureCard key={titleKey} $order={order} data-snap="0.5" data-equal="feature">
                    <S.FeatureTitle>
                      <Icon size={30} strokeWidth={2} aria-hidden="true" />
                      {t(titleKey)}
                    </S.FeatureTitle>
                    <S.FeatureDesc>{lowerFirst(t(descKey))}</S.FeatureDesc>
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
      </S.Body>
    </Modal>
  )
}
