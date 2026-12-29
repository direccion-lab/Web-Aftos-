import DRAWING from '@assets/about-dibujo.webp'
import TEAM from '@assets/about-equipo.webp'
import STAND from '@assets/about-stand.webp'
import { BREAKPOINTS } from '@theme/breakpoints'
import { X } from 'lucide-react'
import { type KeyboardEvent, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './AboutPage.styled'
import { type PillarItem, PillarList } from './PillarList'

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

// Fotos pegadas junto al texto. La última queda por encima de las otras dos.
// Con sus cintas, van de una línea del fondo a la cuarta siguiente, sin pasarse.
const SNAPSHOTS = [
  { src: TEAM, left: 0, top: 3.6, tilt: -5 },
  { src: DRAWING, left: 53.4, top: 7.6, tilt: 4 },
  { src: STAND, left: 27.8, top: 41.4, tilt: -1.5 },
]

type Layer = PillarId | 'none' | 'both'

// Todas las variantes se apilan en el mismo hueco: la zona mide lo que la más
// alta, así nada de debajo se mueve al abrir o cerrar un banner.
// 'both' (Misión y Visión a la vez) solo existe en pantallas anchas.
const LAYERS: Layer[] = ['none', 'mission', 'vision', 'both', 'values']

const OPEN_IN: Record<Layer, PillarId[]> = {
  none: [],
  mission: ['mission'],
  vision: ['vision'],
  both: ['mission', 'vision'],
  values: ['values'],
}

const isWide = () => window.matchMedia(`(min-width: ${BREAKPOINTS.md + 1}px)`).matches

export const AboutPage = () => {
  const { t } = useTranslation()
  const [layer, setLayer] = useState<Layer>('none')
  // Solo se estira el banner recién abierto, no el que ya lo estaba
  const [justOpened, setJustOpened] = useState<PillarId | null>(null)
  const pillarsRef = useRef<HTMLDivElement>(null)
  const focusNext = useRef<string | null>(null)

  // Al abrir, el foco va a la X; al cerrar, vuelve a la palabra
  // biome-ignore lint/correctness/useExhaustiveDependencies: el foco se mueve cuando cambia la variante visible
  useEffect(() => {
    if (!focusNext.current) return
    pillarsRef.current
      ?.querySelector<HTMLElement>(`[data-active="true"] [data-focus="${focusNext.current}"]`)
      ?.focus({ preventScroll: true })
    focusNext.current = null
  }, [layer])

  // Si la ventana se estrecha con los dos abiertos, se queda solo uno
  useEffect(() => {
    if (layer !== 'both') return
    const onResize = () => {
      if (!isWide()) setLayer('mission')
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [layer])

  // Al pulsar fuera de los banners, se cierran. El foco se queda donde se ha pulsado
  useEffect(() => {
    if (layer === 'none') return
    const onClick = ({ target }: MouseEvent) => {
      if (!(target instanceof Element)) return
      const inside = target.closest('[data-pillar-box], button')
      if (inside && pillarsRef.current?.contains(inside)) return
      // Seleccionar texto y soltar fuera no cuenta como pulsar
      if (window.getSelection()?.toString()) return
      setJustOpened(null)
      setLayer('none')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [layer])

  const show = (id: PillarId) => {
    focusNext.current = `close-${id}`
    setJustOpened(id)
    const other = layer === 'mission' || layer === 'vision'
    setLayer(other && id !== 'values' && isWide() ? 'both' : id)
  }

  const close = (id: PillarId) => {
    focusNext.current = `word-${id}`
    setJustOpened(null)
    if (layer === 'both') setLayer(id === 'mission' ? 'vision' : 'mission')
    else setLayer('none')
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Escape' || layer === 'none') return
    focusNext.current = `word-${OPEN_IN[layer][0]}`
    setLayer('none')
  }

  const closeButton = (id: PillarId) => (
    <S.CloseButton
      type="button"
      $middle={id === 'values'}
      data-focus={`close-${id}`}
      aria-label={t(TRANSLATION.ABOUT.CLOSE)}
      onClick={() => close(id)}
    >
      <X strokeWidth={2.6} />
    </S.CloseButton>
  )

  const renderLayer = (current: Layer) => {
    if (current === 'values') {
      return (
        <S.Opened role="region" aria-label={t(TRANSLATION.ABOUT.VALUES_EYEBROW)}>
          <S.ValuesGrid>
            {VALUES.map((value) => (
              <S.Box key={value.titleKey} $centered data-pillar-box>
                <S.BoxTitle>{t(value.titleKey)}</S.BoxTitle>
                <S.BoxText>{t(value.descKey)}</S.BoxText>
              </S.Box>
            ))}
          </S.ValuesGrid>
          {closeButton('values')}
        </S.Opened>
      )
    }
    return PILLARS.map((pillar) => {
      const side = pillar.id === 'mission' ? 'left' : 'right'
      const grows = layer === current && justOpened === pillar.id
      return pillar.id !== 'values' && OPEN_IN[current].includes(pillar.id) ? (
        <S.Opened key={pillar.id} $side={side} role="region" aria-label={t(pillar.labelKey)}>
          <S.Box $growFrom={grows ? side : undefined} data-pillar-box>
            {paragraphs(t(TEXT_KEYS[pillar.id])).map((text) => (
              <S.BoxText key={text}>{text}</S.BoxText>
            ))}
          </S.Box>
          {closeButton(pillar.id)}
        </S.Opened>
      ) : (
        <S.Word
          key={pillar.id}
          type="button"
          data-focus={`word-${pillar.id}`}
          $accent={pillar.id === 'values'}
          onClick={() => show(pillar.id)}
        >
          {t(pillar.labelKey)}
        </S.Word>
      )
    })
  }

  const mobilePillars: PillarItem[] = PILLARS.map(({ id, labelKey }) => ({
    id,
    label: t(labelKey),
    accent: id === 'values',
    content:
      id === 'values'
        ? VALUES.map(({ titleKey, descKey }) => ({ title: t(titleKey), text: t(descKey) }))
        : paragraphs(t(TEXT_KEYS[id])).map((text) => ({ text })),
  }))

  return (
    <S.Section>
      <S.Intro>
        <S.IntroCopy data-grid-rows>
          <S.IntroTitle>{t(TRANSLATION.ABOUT.ABOUT_TITLE)}</S.IntroTitle>
          <S.IntroText>{t(TRANSLATION.ABOUT.ABOUT_P1)}</S.IntroText>
          <S.IntroText>{t(TRANSLATION.ABOUT.ABOUT_P2)}</S.IntroText>
        </S.IntroCopy>
        <S.Photos>
          <S.PhotoStack>
            {SNAPSHOTS.map((snapshot) => (
              <S.Snapshot
                key={snapshot.src}
                $left={snapshot.left}
                $top={snapshot.top}
                $tilt={snapshot.tilt}
              >
                <img src={snapshot.src} alt="" />
              </S.Snapshot>
            ))}
          </S.PhotoStack>
        </S.Photos>
      </S.Intro>

      <S.Pillars ref={pillarsRef} onKeyDown={onKeyDown} data-grid-block>
        {LAYERS.map((item) => {
          const active = layer === item
          return (
            <S.Layer
              key={item}
              $active={active}
              $closed={item === 'none'}
              data-active={active}
              aria-hidden={!active}
              inert={!active}
            >
              {renderLayer(item)}
            </S.Layer>
          )
        })}
        <PillarList items={mobilePillars} />
      </S.Pillars>
    </S.Section>
  )
}
