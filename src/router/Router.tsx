import { createBrowserRouter, type RouteObject } from 'react-router-dom'
import { PublicLayout } from '@/layout/PublicLayout/PublicLayout'
import { DonationPage, HomePage, LegalPage, NotFoundPage } from '@/pages'
import { ROUTES } from './Routes.type'

const routes: RouteObject[] = [
  {
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: ROUTES.HOME,
        element: <HomePage />,
      },
      {
        path: ROUTES.DONATIONS,
        element: <DonationPage />,
      },
      {
        path: ROUTES.LEGAL_NOTICE,
        element: <LegalPage kind="notice" />,
      },
      {
        path: ROUTES.PRIVACY,
        element: <LegalPage kind="privacy" />,
      },
      {
        path: ROUTES.COOKIES,
        element: <LegalPage kind="cookies" />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]

export const Router = createBrowserRouter(routes)
