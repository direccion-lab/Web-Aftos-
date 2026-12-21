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

type Layer = PillarId | 'none'

// Todas las variantes se apilan en el mismo hueco: la zona mide lo que la más
// alta, así nada de debajo se mueve al abrir o cerrar un banner.
const LAYERS: Layer[] = ['none', 'mission', 'values', 'vision']

export const AboutPage = () => {
  const { t } = useTranslation()
  const [open, setOpen] = useState<PillarId | null>(null)
  const closeRefs = useRef<Partial<Record<PillarId, HTMLButtonElement | null>>>({})
  const wordRefs = useRef<Partial<Record<PillarId, HTMLButtonElement | null>>>({})
  const lastOpened = useRef<PillarId | null>(null)

  // Al abrir, el foco va a la X; al cerrar, vuelve a la palabra
  useEffect(() => {
    if (open) closeRefs.current[open]?.focus()
    else if (lastOpened.current) wordRefs.current[lastOpened.current]?.focus()
  }, [open])

  const show = (id: PillarId) => {
    lastOpened.current = id
    setOpen(id)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') setOpen(null)
  }

  const closeButton = (id: PillarId) => (
    <S.CloseButton
      ref={(el) => {
        closeRefs.current[id] = el
      }}
      type="button"
      aria-label={t(TRANSLATION.ABOUT.CLOSE)}
      onClick={() => setOpen(null)}
    >
      <X size={40} strokeWidth={2.6} />
    </S.CloseButton>
  )

  // En la fila cerrada, guardamos la palabra para devolverle el foco
  const word = (pillar: (typeof PILLARS)[number], layer: Layer) => (
    <S.Word
      key={pillar.id}
      ref={
        layer === 'none'
          ? (el) => {
              wordRefs.current[pillar.id] = el
            }
          : undefined
      }
      type="button"
      $accent={pillar.id === 'values'}
      onClick={() => show(pillar.id)}
    >
      {t(pillar.labelKey)}
    </S.Word>
  )

  const renderLayer = (layer: Layer) => {
    if (layer === 'values') {
      return (
        <S.Opened $wide role="region" aria-label={t(TRANSLATION.ABOUT.VALUES_EYEBROW)}>
          <S.ValuesGrid>
            {VALUES.map((value) => (
              <S.Box key={value.titleKey} $centered>
                <S.BoxTitle>{t(value.titleKey)}</S.BoxTitle>
                <S.BoxText>{t(value.descKey)}</S.BoxText>
              </S.Box>
            ))}
          </S.ValuesGrid>
          {closeButton('values')}
        </S.Opened>
      )
    }
    return PILLARS.map((pillar) =>
      pillar.id !== 'values' && layer === pillar.id ? (
        <S.Opened key={pillar.id} role="region" aria-label={t(pillar.labelKey)}>
          <S.Box>
            {paragraphs(t(TEXT_KEYS[pillar.id])).map((text) => (
              <S.BoxText key={text}>{text}</S.BoxText>
            ))}
          </S.Box>
          {closeButton(pillar.id)}
        </S.Opened>
      ) : (
        word(pillar, layer)
      )
    )
  }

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
        {LAYERS.map((layer) => {
          const active = (open ?? 'none') === layer
          return (
            <S.Layer key={layer} $active={active} aria-hidden={!active} inert={!active}>
              {renderLayer(layer)}
            </S.Layer>
          )
        })}
      </S.Pillars>
    </S.Section>
  )
}
