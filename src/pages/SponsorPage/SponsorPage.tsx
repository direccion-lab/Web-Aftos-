import { useTranslation } from 'react-i18next'
import { HandTitle } from '@/components/SectionTitle/SectionTitle'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './SponsorPage.styled'

// Para añadir un sponsor, copia una entrada. Si hay logo, ponlo en `logo`.
const SPONSORS = [
  {
    id: 'fundacion-methos',
    name: 'Fundación Methos',
    kicker: 'Fundación',
    wordmark: 'methos',
    logo: '',
    websiteUrl: 'https://fundacion-methos.es',
  },
]

export const SponsorPage = () => {
  const { t } = useTranslation()

  return (
    <S.Section>
      <HandTitle>{t(TRANSLATION.SPONSORS.PAGE_TITLE)}</HandTitle>
      <S.Band>
        {SPONSORS.map((sponsor) => (
          <S.SponsorLink
            key={sponsor.id}
            href={sponsor.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={sponsor.name}
          >
            {sponsor.logo ? (
              <img src={sponsor.logo} alt={sponsor.name} />
            ) : (
              <S.Wordmark aria-hidden="true">
                <S.Kicker>{sponsor.kicker}</S.Kicker>
                {sponsor.wordmark}
              </S.Wordmark>
            )}
          </S.SponsorLink>
        ))}
      </S.Band>
    </S.Section>
  )
}
