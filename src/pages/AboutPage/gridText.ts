import { media } from '@theme/breakpoints'
import { css } from 'styled-components'

// Texto de móvil sobre la cuadrícula: en cada cuadro caben 3, 4 o 5 renglones justos, según
// su tamaño, y las líneas del fondo pasan siempre entre dos renglones. Los bloques tienen que
// empezar en una línea y sus separaciones medir renglones enteros (--line).
export const gridText = css`
  ${media.md} {
    --line: calc(var(--cell) / 5);
    font-size: clamp(0.875rem, calc(var(--line) * 0.72), 1rem);
    line-height: var(--line);
  }

  ${media.sm} {
    --line: calc(var(--cell) / 4);
  }

  ${media.xs} {
    --line: calc(var(--cell) / 3);
  }
`
