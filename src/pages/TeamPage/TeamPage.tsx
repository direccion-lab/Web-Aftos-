import { TeamCarousel, type TeamMember } from '@features/index'
import { useTranslation } from 'react-i18next'
import artLeadImg from '@/assets/art_lead.png'
import digitalArtistImg from '@/assets/digital_artist.png'
import directorImg from '@/assets/director.png'
import graphicDesignerImg from '@/assets/graphic_designer.webp'
import programmerImg from '@/assets/programmer.png'
import rrhhImg from '@/assets/rrhh.png'
import { PillTitle } from '@/components/SectionTitle/SectionTitle'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './TeamPage.styled'

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'javier',
    nameKey: TRANSLATION.TEAM.MEMBER_1_NAME,
    roleKey: TRANSLATION.TEAM.MEMBER_1_ROLE,
    bioKey: TRANSLATION.TEAM.MEMBER_1_BIO,
    initials: 'JP',
    image: directorImg,
    socials: [],
  },
  {
    id: 'julia',
    nameKey: TRANSLATION.TEAM.MEMBER_3_NAME,
    roleKey: TRANSLATION.TEAM.MEMBER_3_ROLE,
    bioKey: TRANSLATION.TEAM.MEMBER_3_BIO,
    initials: 'JG',
    image: artLeadImg,
    socials: [],
  },
  {
    id: 'daniel',
    nameKey: TRANSLATION.TEAM.MEMBER_4_NAME,
    roleKey: TRANSLATION.TEAM.MEMBER_4_ROLE,
    bioKey: TRANSLATION.TEAM.MEMBER_4_BIO,
    initials: 'DS',
    image: digitalArtistImg,
    socials: [],
  },
  {
    id: 'ivan',
    nameKey: TRANSLATION.TEAM.MEMBER_6_NAME,
    roleKey: TRANSLATION.TEAM.MEMBER_6_ROLE,
    bioKey: TRANSLATION.TEAM.MEMBER_6_BIO,
    initials: 'IM',
    image: programmerImg,
    socials: [],
  },
  {
    id: 'fernando',
    nameKey: TRANSLATION.TEAM.MEMBER_8_NAME,
    roleKey: TRANSLATION.TEAM.MEMBER_8_ROLE,
    bioKey: TRANSLATION.TEAM.MEMBER_8_BIO,
    initials: 'FS',
    image: rrhhImg,
    // Más cerca y más arriba, con el aire sobre la cabeza parecido al de los demás
    imageStyle: {
      objectPosition: '50% 30%',
      transform: 'scale(1.15)',
      transformOrigin: '24% 0',
    },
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
