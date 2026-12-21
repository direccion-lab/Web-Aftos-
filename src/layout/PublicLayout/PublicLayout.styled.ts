import TEXTURE from '@assets/texture-bg.webp'
import styled from 'styled-components'

// Fondo azul con textura y la cuadrícula amarilla de la plantilla
export const SectionBackground = styled.div`
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.colors.primary};
  background-image:
    linear-gradient(${({ theme }) => theme.colors.grid} 2px, transparent 2px),
    linear-gradient(90deg, ${({ theme }) => theme.colors.grid} 2px, transparent 2px),
    url(${TEXTURE});
  background-size:
    128px 128px,
    128px 128px,
    1920px auto;
  background-position:
    -2px -2px,
    -2px -2px,
    center top;

  @media (max-width: 768px) {
    background-size:
      72px 72px,
      72px 72px,
      1280px auto;
  }
`
