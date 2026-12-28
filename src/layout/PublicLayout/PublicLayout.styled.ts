import TEXTURE from '@assets/texture-bg.webp'
import { media } from '@theme/breakpoints'
import styled from 'styled-components'

export const SectionBackground = styled.div`
  position: relative;
  isolation: isolate;
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.colors.primary};
`

// Capa aparte para poder medir los cuadros según el ancho real de la página
export const GridLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;
  container-type: inline-size;
  pointer-events: none;
`

// Cuadrícula de la plantilla: 15 cuadros de ancho en ordenador, 10 en tablet y
// 6 en móvil. La textura (texture-bg.webp) son las manchas de la plantilla, con
// transparencia, y se repite sin que se note la unión.
export const GridPattern = styled.div`
  --cell: calc(100cqw / 15);
  height: 100%;
  background-image:
    linear-gradient(${({ theme }) => theme.colors.grid} 2px, transparent 2px),
    linear-gradient(90deg, ${({ theme }) => theme.colors.grid} 2px, transparent 2px),
    url("${TEXTURE}");
  background-size: var(--cell) var(--cell), var(--cell) var(--cell), 1920px 1120px;
  background-position-x: 0, -1px, 0;

  ${media.lg} {
    --cell: calc(100cqw / 10);
  }

  ${media.md} {
    --cell: calc(100cqw / 6);
  }
`
