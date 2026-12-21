import styled from 'styled-components'

export const PageWrapper = styled.main`
  width: 100%;
  display: flex;
  flex-direction: column;

  > section {
    scroll-margin-top: 96px;
  }
`

// Línea amarilla bajo el carrusel
export const HeroLine = styled.div`
  width: 100%;
  height: 3px;
  background: ${({ theme }) => theme.colors.accent};
`
