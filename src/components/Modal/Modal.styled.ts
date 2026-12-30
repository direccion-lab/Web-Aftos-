import TEXTURE from '@assets/texture-bg.webp'
import { fadeInUp } from '@theme/animations'
import { media } from '@theme/breakpoints'
import styled, { css } from 'styled-components'

export const Overlay = styled.div<{ $visible: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(13, 24, 42, 0.82);
  backdrop-filter: blur(8px);
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  visibility: ${({ $visible }) => ($visible ? 'visible' : 'hidden')};
  /* Visible desde el primer momento, para poder llevar el foco a la ventana */
  transition: opacity 0.3s ease, visibility 0s ${({ $visible }) => ($visible ? '0s' : '0.3s')};

  ${media.sm} {
    padding: 12px;
  }
`

// El marco no se desplaza: solo se mueve lo que hay dentro (Scroll)
export const Frame = styled.div<{ $visible: boolean }>`
  position: relative;
  display: flex;
  width: 100%;
  max-width: 1120px;
  max-height: 92vh;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.primary};
  border: 3px solid ${({ theme }) => theme.colors.accent};
  border-radius: 28px;
  box-shadow: 0 0 24px rgba(251, 216, 86, 0.4);
  animation: ${({ $visible }) => ($visible ? fadeInUp : 'none')} 0.4s ease;

  ${media.sm} {
    max-height: 92vh;
    border-radius: 22px;
  }
`

export const Scroll = styled.div`
  width: 100%;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.colors.accent} transparent;
`

// La cuadrícula tiene 13 cuadros de ancho en ordenador y 8 en móvil. Los textos,
// las tarjetas y las separaciones se miden en cuadros (--cell) para que encajen.
// Va dentro de Scroll para medir solo el hueco que deja libre la barra de desplazamiento;
// si no, el último cuadro queda medio tapado y lo centrado se ve corrido a la izquierda.
export const Content = styled.div`
  container-type: inline-size;
`

export const CloseButton = styled.button`
  position: absolute;
  top: 28px;
  right: 28px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 68px;
  height: 56px;
  padding: 0;
  border: none;
  border-radius: 16px;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
    transform: scale(1.05);
  }

  ${media.md} {
    top: 12px;
    right: 12px;
    width: 48px;
    height: 44px;
    border-radius: 12px;

    svg {
      width: 30px;
      height: 30px;
    }
  }
`

/* ---- Cuerpo con la cuadrícula y la textura de la web ---- */

export const gridBackdrop = css`
  background-image:
    linear-gradient(${({ theme }) => theme.colors.grid} 2px, transparent 2px),
    linear-gradient(90deg, ${({ theme }) => theme.colors.grid} 2px, transparent 2px),
    url("${TEXTURE}");
  background-size: var(--cell) var(--cell), var(--cell) var(--cell), 1440px 840px;
  background-position: 0 -1px, -1px 0, 0 0;

  ${media.md} {
    background-position: 0 -1px, calc(var(--cell) / 2 - 1px) 0, 0 0;
  }
`

export const GridContent = styled.div`
  display: flex;
  flex-direction: column;
  --cell: calc(100cqw / 13);
  gap: var(--cell);
  padding: 0 var(--cell) 80px;
  ${gridBackdrop}

  ${media.md} {
    --cell: calc(100cqw / 8);
    padding: 0 calc(var(--cell) / 2) 44px;
  }
`

// Ocupa un cuadro de alto: lo que va debajo empieza en la línea siguiente
export const GridTitle = styled.h3`
  display: flex;
  align-items: center;
  height: var(--cell);
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.6rem, 3vw, 2.25rem);
  font-weight: 700;
  line-height: 1.1;
  text-align: center;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
`
