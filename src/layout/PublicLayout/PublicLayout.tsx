import { darkTheme } from '@theme/theme'
import { Outlet } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'
import { CookieBanner } from '@/components/CookieBanner/CookieBanner'
import { Footer } from '@/components/Footer/Footer'
import { Navbar } from '@/components/Navbar/Navbar'
import { GridBackground } from './GridBackground'
import * as S from './PublicLayout.styled'

export const PublicLayout = () => {
  return (
    <ThemeProvider theme={darkTheme}>
      <S.SectionBackground>
        <GridBackground />
        <Navbar />
        <Outlet />
        <Footer />
        <CookieBanner />
      </S.SectionBackground>
    </ThemeProvider>
  )
}
