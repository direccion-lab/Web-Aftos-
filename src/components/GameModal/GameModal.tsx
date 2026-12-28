import { Clock, Download, HeartPulse, Users, Wrench, X } from 'lucide-react'
import { useCallback, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import gameZip from '@/assets/downloads/Presskit.zip?url'
import { PillTitle } from '@/components/SectionTitle/SectionTitle'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './GameModal.styled'

interface GameModalProps {
  isOpen: boolean
  onClose: () => void
  coverImage?: string
}

const FEATURES = [
  {
    Icon: Clock,
    titleKey: TRANSLATION.GAME_MODAL.FEATURE_1_TITLE,
    descKey: TRANSLATION.GAME_MODAL.FEATURE_1_DESC,
  },
  {
    Icon: HeartPulse,
    titleKey: TRANSLATION.GAME_MODAL.FEATURE_2_TITLE,
    descKey: TRANSLATION.GAME_MODAL.FEATURE_2_DESC,
  },
  {
    Icon: Wrench,
    titleKey: TRANSLATION.GAME_MODAL.FEATURE_3_TITLE,
    descKey: TRANSLATION.GAME_MODAL.FEATURE_3_DESC,
  },
  {
    Icon: Users,
    titleKey: TRANSLATION.GAME_MODAL.FEATURE_4_TITLE,
    descKey: TRANSLATION.GAME_MODAL.FEATURE_4_DESC,
  },
]

export const GameModal = ({ isOpen, onClose, coverImage }: GameModalProps) => {
  const { t } = useTranslation()

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = gameZip
    link.download = 'Presskit.zip'
    link.click()
  }

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose]
  )

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleKeyDown])

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose()
  }

  const title = t(TRANSLATION.GAMES.GAME_1_TITLE)

  return (
    <S.Overlay $visible={isOpen} onClick={handleOverlayClick}>
      <S.Modal $visible={isOpen} role="dialog" aria-modal="true" aria-label={title}>
        <S.CloseButton type="button" onClick={onClose} aria-label={t(TRANSLATION.GAME_MODAL.CLOSE)}>
          <X size={24} strokeWidth={2.6} />
        </S.CloseButton>

        <S.Scroll>
          {coverImage && <S.Cover src={coverImage} alt="" />}

          <S.Content>
            <PillTitle>{title}</PillTitle>

            <S.Section>
              <S.SectionTitle>{t(TRANSLATION.GAME_MODAL.DESCRIPTION_TITLE)}</S.SectionTitle>
              <S.HighlightText>{t(TRANSLATION.GAME_MODAL.DESCRIPTION_SHORT)}</S.HighlightText>
              <S.Text>{t(TRANSLATION.GAME_MODAL.DESCRIPTION_FULL)}</S.Text>
            </S.Section>

            <S.Section>
              <S.SectionTitle>{t(TRANSLATION.GAME_MODAL.STORY_TITLE)}</S.SectionTitle>
              <S.Text>{t(TRANSLATION.GAME_MODAL.STORY_DESC)}</S.Text>
            </S.Section>

            <S.Section>
              <S.SectionTitle>{t(TRANSLATION.GAME_MODAL.FEATURES_TITLE)}</S.SectionTitle>
              <S.FeatureGrid>
                {FEATURES.map(({ Icon, titleKey, descKey }) => (
                  <S.FeatureCard key={titleKey}>
                    <Icon size={32} strokeWidth={1.8} aria-hidden="true" />
                    <S.FeatureTitle>{t(titleKey)}</S.FeatureTitle>
                    <S.FeatureDesc>{t(descKey)}</S.FeatureDesc>
                  </S.FeatureCard>
                ))}
              </S.FeatureGrid>
            </S.Section>

            <S.InfoCard>
              <S.InfoItem>
                <S.InfoLabel>{t(TRANSLATION.GAME_MODAL.LANGUAGES_TITLE)}</S.InfoLabel>
                <S.InfoValue>{t(TRANSLATION.GAME_MODAL.LANGUAGES_LIST)}</S.InfoValue>
              </S.InfoItem>
              <S.InfoItem>
                <S.InfoLabel>{t(TRANSLATION.GAME_MODAL.PLATFORMS_TITLE)}</S.InfoLabel>
                <S.InfoValue>{t(TRANSLATION.GAME_MODAL.PLATFORMS_DESC)}</S.InfoValue>
              </S.InfoItem>
              <S.DownloadButton type="button" onClick={handleDownload}>
                <Download size={20} />
                {t(TRANSLATION.GAME_MODAL.DOWNLOAD_BUTTON)}
              </S.DownloadButton>
            </S.InfoCard>
          </S.Content>
        </S.Scroll>
      </S.Modal>
    </S.Overlay>
  )
}
