import { createBrowserRouter, type RouteObject } from 'react-router-dom'
import { LegalModal } from '@/components/LegalModal/LegalModal'
import { PublicLayout } from '@/layout/PublicLayout/PublicLayout'
import { HomePage, NotFoundPage } from '@/pages'
import { ROUTES } from './Routes.type'

const routes: RouteObject[] = [
  {
    element: <PublicLayout />,
    children: [
      {
        path: ROUTES.HOME,
        element: <HomePage />,
        children: [
          {
            path: ROUTES.LEGAL_NOTICE,
            element: <LegalModal key="notice" kind="notice" />,
          },
          {
            path: ROUTES.PRIVACY,
            element: <LegalModal key="privacy" kind="privacy" />,
          },
          {
            path: ROUTES.COOKIES,
            element: <LegalModal key="cookies" kind="cookies" />,
          },
        ],
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]

export const Router = createBrowserRouter(routes)
