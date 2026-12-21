import TEXTURE from '@assets/texture-bg.svg'
import styled from 'styled-components'

// Fondo azul con textura y la cuadrícula amarilla de la plantilla.
// La textura (texture-bg.svg) es ruido generado: nítida en cualquier pantalla y
// se repite sin cortes.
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
    url("${TEXTURE}");
  background-size:
    128px 128px,
    128px 128px,
    900px 900px;
  background-position:
    -2px -2px,
    -2px -2px,
    0 0;

  @media (max-width: 768px) {
    background-size:
      72px 72px,
      72px 72px,
      900px 900px;
  }
`
