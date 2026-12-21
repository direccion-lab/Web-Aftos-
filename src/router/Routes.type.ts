const BASE_PATH = '/'

export const ROUTES = {
  HOME: BASE_PATH,
  DONATIONS: `${BASE_PATH}donations`,
  LEGAL_NOTICE: `${BASE_PATH}aviso-legal`,
  PRIVACY: `${BASE_PATH}privacidad`,
} as const

export const SECTION_IDS = {
  GAMES: 'games',
  ABOUT: 'about',
  SPONSORS: 'sponsors',
  TEAM: 'team',
  CONTACT: 'contact',
} as const

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES]

export const ROUTES_LIST = Object.values(ROUTES)
