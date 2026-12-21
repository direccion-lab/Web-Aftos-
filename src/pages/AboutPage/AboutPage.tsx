import BANNER from '@assets/Banner_team.png'
import { type KeyboardEvent, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './AboutPage.styled'

type TabId = 'mission' | 'values' | 'vision'

const TABS: { id: TabId; labelKey: string }[] = [
  { id: 'mission', labelKey: TRANSLATION.ABOUT.MISSION_EYEBROW },
  { id: 'values', labelKey: TRANSLATION.ABOUT.VALUES_EYEBROW },
  { id: 'vision', labelKey: TRANSLATION.ABOUT.VISION_EYEBROW },
]

const VALUES = [
  { titleKey: TRANSLATION.ABOUT.VALUE_1_TITLE, descKey: TRANSLATION.ABOUT.VALUE_1_DESC },
  { titleKey: TRANSLATION.ABOUT.VALUE_2_TITLE, descKey: TRANSLATION.ABOUT.VALUE_2_DESC },
  { titleKey: TRANSLATION.ABOUT.VALUE_3_TITLE, descKey: TRANSLATION.ABOUT.VALUE_3_DESC },
]

export const AboutPage = () => {
  const { t } = useTranslation()
  const [active, setActive] = useState<TabId>('values')
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    mission: null,
    values: null,
    vision: null,
  })

  // Flechas izquierda/derecha para moverse entre pestañas
  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    const index = TABS.findIndex((tab) => tab.id === active)
    const step = event.key === 'ArrowRight' ? 1 : -1
    const next = TABS[(index + step + TABS.length) % TABS.length].id
    setActive(next)
    tabRefs.current[next]?.focus()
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

      <S.Tabs role="tablist" aria-label={t(TRANSLATION.ABOUT.ABOUT_TITLE)}>
        {TABS.map((tab) => (
          <S.Tab
            key={tab.id}
            ref={(el) => {
              tabRefs.current[tab.id] = el
            }}
            id={`about-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            aria-controls={`about-panel-${tab.id}`}
            tabIndex={active === tab.id ? 0 : -1}
            $active={active === tab.id}
            onClick={() => setActive(tab.id)}
            onKeyDown={onTabKeyDown}
          >
            {t(tab.labelKey)}
          </S.Tab>
        ))}
      </S.Tabs>

      <S.Panel
        key={active}
        id={`about-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`about-tab-${active}`}
      >
        {active === 'mission' && (
          <>
            <S.PanelTitle>{t(TRANSLATION.ABOUT.MISSION_TITLE)}</S.PanelTitle>
            <S.PanelText>{t(TRANSLATION.ABOUT.MISSION_DESC)}</S.PanelText>
          </>
        )}
        {active === 'vision' && (
          <>
            <S.PanelTitle>{t(TRANSLATION.ABOUT.VISION_TITLE)}</S.PanelTitle>
            <S.PanelText>{t(TRANSLATION.ABOUT.VISION_DESC)}</S.PanelText>
          </>
        )}
        {active === 'values' && (
          <>
            <S.PanelTitle>{t(TRANSLATION.ABOUT.VALUES_TITLE)}</S.PanelTitle>
            <S.ValuesGrid>
              {VALUES.map((value) => (
                <S.ValueCard key={value.titleKey}>
                  <S.ValueTitle>{t(value.titleKey)}</S.ValueTitle>
                  <S.ValueText>{t(value.descKey)}</S.ValueText>
                </S.ValueCard>
              ))}
            </S.ValuesGrid>
          </>
        )}
      </S.Panel>
    </S.Section>
  )
}
