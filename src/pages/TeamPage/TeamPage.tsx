import { TeamCarousel, type TeamMember } from '@features/index'
import { useTranslation } from 'react-i18next'
import artLeadImg from '@/assets/art_lead.png'
import digitalArtistImg from '@/assets/digital_artist.png'
import directorImg from '@/assets/director.png'
import graphicDesignerImg from '@/assets/graphic_designer.webp'
import programmerImg from '@/assets/programmer.webp'
import rrhhImg from '@/assets/rrhh.webp'
import { PillTitle } from '@/components/SectionTitle/SectionTitle'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './TeamPage.styled'

// Los encuadres igualan las caras con la de Natalia, que va sin retocar: tamaño parecido
// de los ojos a la barbilla y el mismo aire sobre la cabeza
const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'javier',
    nameKey: TRANSLATION.TEAM.MEMBER_1_NAME,
    roleKey: TRANSLATION.TEAM.MEMBER_1_ROLE,
    bioKey: TRANSLATION.TEAM.MEMBER_1_BIO,
    initials: 'JP',
    image: directorImg,
    frame: { width: 101.5, left: -1, top: -15.7 },
    socials: [],
  },
  {
    id: 'julia',
    nameKey: TRANSLATION.TEAM.MEMBER_3_NAME,
    roleKey: TRANSLATION.TEAM.MEMBER_3_ROLE,
    bioKey: TRANSLATION.TEAM.MEMBER_3_BIO,
    initials: 'JG',
    image: artLeadImg,
    frame: { width: 115, left: -13, top: -13.2 },
    socials: [],
  },
  {
    id: 'daniel',
    nameKey: TRANSLATION.TEAM.MEMBER_4_NAME,
    roleKey: TRANSLATION.TEAM.MEMBER_4_ROLE,
    bioKey: TRANSLATION.TEAM.MEMBER_4_BIO,
    initials: 'DS',
    image: digitalArtistImg,
    frame: { width: 75, left: 12.2, top: 4.5, background: '#fff' },
    socials: [],
  },
  {
    id: 'ivan',
    nameKey: TRANSLATION.TEAM.MEMBER_6_NAME,
    roleKey: TRANSLATION.TEAM.MEMBER_6_ROLE,
    bioKey: TRANSLATION.TEAM.MEMBER_6_BIO,
    initials: 'IM',
    image: programmerImg,
    frame: { width: 115, left: -13, top: -13.2 },
    socials: [],
  },
  {
    id: 'fernando',
    nameKey: TRANSLATION.TEAM.MEMBER_8_NAME,
    roleKey: TRANSLATION.TEAM.MEMBER_8_ROLE,
    bioKey: TRANSLATION.TEAM.MEMBER_8_BIO,
    initials: 'FS',
    image: rrhhImg,
    frame: { width: 104, left: 0, top: -19.4 },
    socials: [],
  },
  {
    id: 'natalia',
    nameKey: TRANSLATION.TEAM.MEMBER_9_NAME,
    roleKey: TRANSLATION.TEAM.MEMBER_9_ROLE,
    bioKey: TRANSLATION.TEAM.MEMBER_9_BIO,
    initials: 'NG',
    image: graphicDesignerImg,
    socials: [],
  },
]

export const TeamPage = () => {
  const { t } = useTranslation()

  return (
    <S.Section>
      <S.Heading>
        <PillTitle>{t(TRANSLATION.TEAM.CAROUSEL_TITLE)}</PillTitle>
      </S.Heading>
      <TeamCarousel members={TEAM_MEMBERS} />
    </S.Section>
  )
}
