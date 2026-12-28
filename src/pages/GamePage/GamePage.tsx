import gameCover from '@assets/game-cover.webp'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GameModal } from '@/components/GameModal/GameModal'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './GamePage.styled'

export const GamePage = () => {
  const { t } = useTranslation()
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <S.Section>
      <S.Panel>
        <S.Heading data-grid-start>
          <S.Title>{t(TRANSLATION.GAMES.IN_PROGRESS)}</S.Title>
        </S.Heading>

        <S.CoverButton type="button" onClick={() => setModalOpen(true)}>
          <S.Cover src={gameCover} alt={t(TRANSLATION.GAMES.GAME_1_TITLE)} loading="lazy" />
          <S.Discover>{t(TRANSLATION.GAMES.DISCOVER)}</S.Discover>
        </S.CoverButton>
      </S.Panel>

      <GameModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </S.Section>
  )
}
