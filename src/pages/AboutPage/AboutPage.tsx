import BANNER from '@assets/Banner_team.png'
import { X } from 'lucide-react'
import { type KeyboardEvent, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './AboutPage.styled'

type PillarId = 'mission' | 'values' | 'vision'

const PILLARS: { id: PillarId; labelKey: string }[] = [
  { id: 'mission', labelKey: TRANSLATION.ABOUT.MISSION_EYEBROW },
  { id: 'values', labelKey: TRANSLATION.ABOUT.VALUES_EYEBROW },
  { id: 'vision', labelKey: TRANSLATION.ABOUT.VISION_EYEBROW },
]

const TEXT_KEYS: Record<'mission' | 'vision', string> = {
  mission: TRANSLATION.ABOUT.MISSION_DESC,
  vision: TRANSLATION.ABOUT.VISION_DESC,
}

const VALUES = [
  { titleKey: TRANSLATION.ABOUT.VALUE_1_TITLE, descKey: TRANSLATION.ABOUT.VALUE_1_DESC },
  { titleKey: TRANSLATION.ABOUT.VALUE_2_TITLE, descKey: TRANSLATION.ABOUT.VALUE_2_DESC },
  { titleKey: TRANSLATION.ABOUT.VALUE_3_TITLE, descKey: TRANSLATION.ABOUT.VALUE_3_DESC },
]

// Una línea en blanco en el texto separa los párrafos
const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)

export const AboutPage = () => {
  const { t } = useTranslation()
  const [open, setOpen] = useState<PillarId | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const wordRefs = useRef<Partial<Record<PillarId, HTMLButtonElement | null>>>({})
  const lastOpened = useRef<PillarId | null>(null)

  // Al abrir, el foco va a la X; al cerrar, vuelve a la palabra
  useEffect(() => {
    if (open) closeRef.current?.focus()
    else if (lastOpened.current) wordRefs.current[lastOpened.current]?.focus()
  }, [open])

  const show = (id: PillarId) => {
    lastOpened.current = id
    setOpen(id)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') setOpen(null)
  }

  const closeButton = (
    <S.CloseButton
      ref={closeRef}
      type="button"
      aria-label={t(TRANSLATION.ABOUT.CLOSE)}
      onClick={() => setOpen(null)}
    >
      <X size={40} strokeWidth={2.6} />
    </S.CloseButton>
  )

  const word = (id: PillarId, labelKey: string) => (
    <S.Word
      key={id}
      ref={(el) => {
        wordRefs.current[id] = el
      }}
      type="button"
      $accent={id === 'values'}
      onClick={() => show(id)}
    >
      {t(labelKey)}
    </S.Word>
  )

  return (
    <S.Section>
      <S.Banner>
        <S.Photo src={BANNER} alt="" aria-hidden="true" />
        <S.Card>
          <S.CardTitle>{t(TRANSLATION.ABOUT.ABOUT_TITLE)}</S.CardTitle>
          <S.CardText>{t(TRANSLATION.ABOUT.ABOUT_P1)}</S.CardText>
          <S.CardText>{t(TRANSLATION.ABOUT.ABOUT_P2)}</S.CardText>
        </S.Card>
      </S.Banner>

      <S.Pillars onKeyDown={onKeyDown}>
        {open === 'values' ? (
          <S.Opened
            key="values"
            $wide
            role="region"
            aria-label={t(TRANSLATION.ABOUT.VALUES_EYEBROW)}
          >
            <S.ValuesGrid>
              {VALUES.map((value) => (
                <S.Box key={value.titleKey} $centered>
                  <S.BoxTitle>{t(value.titleKey)}</S.BoxTitle>
                  <S.BoxText>{t(value.descKey)}</S.BoxText>
                </S.Box>
              ))}
            </S.ValuesGrid>
            {closeButton}
          </S.Opened>
        ) : (
          PILLARS.map((pillar) =>
            pillar.id !== 'values' && open === pillar.id ? (
              <S.Opened key={pillar.id} role="region" aria-label={t(pillar.labelKey)}>
                <S.Box>
                  {paragraphs(t(TEXT_KEYS[pillar.id])).map((text) => (
                    <S.BoxText key={text}>{text}</S.BoxText>
                  ))}
                </S.Box>
                {closeButton}
              </S.Opened>
            ) : (
              word(pillar.id, pillar.labelKey)
            )
          )
        )}
      </S.Pillars>
    </S.Section>
  )
}
