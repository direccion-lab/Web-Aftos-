import { media } from '@theme/breakpoints'
import styled from 'styled-components'

// Título dentro de una píldora amarilla ("NUESTRO EQUIPO", "CONTÁCTANOS")
export const PillTitle = styled.h2`
  display: inline-block;
  margin: 0 auto;
  padding: 10px 44px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.6rem, 3vw, 2.6rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.primary};
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 24px;
  text-align: center;

  ${media.md} {
    padding: 10px 32px;
    font-size: clamp(1.3rem, 6.6vw, 2rem);
  }
`

// Título amarillo con letra manuscrita ("JUEGO EN PROCESO...", "SPONSORS")
export const HandTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: clamp(1.8rem, 3.4vw, 3.1rem);
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
  -webkit-text-stroke: 0.6px currentColor;
  text-align: center;
`
