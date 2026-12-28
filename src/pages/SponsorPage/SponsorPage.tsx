import methosLogo from '@assets/logo-methos.svg'
import { useTranslation } from 'react-i18next'
import { HandTitle } from '@/components/SectionTitle/SectionTitle'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './SponsorPage.styled'

// Para añadir un sponsor, copia una entrada y pon su logo en `logo`.
const SPONSORS = [
  {
    id: 'fundacion-methos',
    name: 'Fundación Methos',
    logo: methosLogo,
    websiteUrl: 'https://fundacion-methos.es',
  },
]

export const SponsorPage = () => {
  const { t } = useTranslation()

  return (
    <S.Section>
      <S.Heading data-grid-start>
        <HandTitle>{t(TRANSLATION.SPONSORS.PAGE_TITLE)}</HandTitle>
      </S.Heading>
      <S.Band>
        {SPONSORS.map((sponsor) => (
          <S.SponsorLink
            key={sponsor.id}
            href={sponsor.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={sponsor.name}
          >
            <img src={sponsor.logo} alt="" />
          </S.SponsorLink>
        ))}
      </S.Band>
    </S.Section>
  )
}
