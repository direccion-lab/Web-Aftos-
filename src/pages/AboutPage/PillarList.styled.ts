import { media } from '@theme/breakpoints'
import styled, { css, keyframes } from 'styled-components'
import { gridText } from './gridText'

// Solo en móvil. Cada palabra ocupa una fila de cuadros y el texto, un número entero de
// ellas: así lo de debajo sigue cuadrando con el fondo, esté abierto o cerrado
export const List = styled.div`
  display: none;

  ${media.md} {
    display: block;
    padding: var(--cell) 0;
  }
`

export const Word = styled.button`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: 100%;
  height: var(--cell);
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.accent};
    border-radius: 12px;
  }
`

// Al pulsar crece y cambia de color un momento, y vuelve a como estaba
const press = keyframes`
  35% {
    color: var(--pressed);
    transform: scale(1.09);
  }
`

const pressColor = keyframes`
  35% { color: var(--pressed); }
`

export const WordText = styled.span<{ $accent: boolean; $pressed: boolean }>`
  --pressed: ${({ theme, $accent }) => ($accent ? theme.colors.textPrimary : theme.colors.accent)};
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2.6rem, 14.5vw, 6rem);
  font-weight: 800;
  line-height: 1;
  text-transform: uppercase;
  color: ${({ theme, $accent }) => ($accent ? theme.colors.accent : theme.colors.textPrimary)};
  transform-origin: right center;

  ${({ $pressed }) =>
    $pressed &&
    css`
      animation: ${press} 0.55s ease-in-out;

      @media (prefers-reduced-motion: reduce) {
        animation-name: ${pressColor};
      }
    `}
`

// Al abrirse tapa los cuadros que ocupa, de lado a lado, con azul liso para que se lea mejor.
// Del fondo solo deja una línea vertical y una horizontal, que se cruzan abajo a la izquierda,
// donde el texto alineado a la derecha deja más hueco (la horizontal pasa entre dos renglones)
export const Panel = styled.div<{ $open: boolean; $rows: number }>`
  --bleed: calc(var(--cell) * 3 - 50%);
  margin-inline: calc(var(--bleed) * -1);
  padding-inline: var(--bleed);
  background:
    linear-gradient(${({ theme }) => theme.colors.grid} 0 0) calc(var(--cell) - 1px) 0 / 2px 100%,
    linear-gradient(${({ theme }) => theme.colors.grid} 0 0) 0 calc(100% - var(--cell) + 1px) / 100% 2px,
    linear-gradient(${({ theme }) => theme.colors.primary} 0 0) 0 1px / 100% calc(100% - 2px);
  background-repeat: no-repeat;
  height: ${({ $open, $rows }) => ($open ? `calc(var(--cell) * ${$rows})` : '0px')};
  overflow: hidden;
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transition:
    height 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.35s ease,
    visibility 0s ${({ $open }) => ($open ? '0s' : '0.45s')};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const PanelBody = styled.div`
  ${gridText}
  padding-top: var(--line);
  text-align: right;
`

export const Title = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: 1.12em;
  font-weight: 400;
  line-height: var(--line);
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
  -webkit-text-stroke: 0.3px currentColor;
`

export const Text = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.textPrimary};

  & + & {
    margin-top: var(--line);
  }

  & + h3 {
    margin-top: var(--line);
  }
`
