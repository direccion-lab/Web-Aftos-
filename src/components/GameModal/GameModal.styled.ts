import HERO_BG from '@assets/game-modal-bg.webp'
import TEXTURE from '@assets/texture-bg.webp'
import { fadeInUp } from '@theme/animations'
import { media } from '@theme/breakpoints'
import styled from 'styled-components'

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
  transition: opacity 0.3s ease, visibility 0.3s;

  ${media.sm} {
    padding: 12px;
  }
`

// El marco no se desplaza: solo se mueve lo que hay dentro (Scroll)
export const Modal = styled.div<{ $visible: boolean }>`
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

// La cuadrícula tiene 13 cuadros de ancho en ordenador y 8 en móvil. Los textos,
// las tarjetas y las separaciones se miden en cuadros (--cell) para que encajen.
export const Scroll = styled.div`
  container-type: inline-size;
  width: 100%;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.colors.accent} transparent;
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

/* ---- Cabecera: el pueblo se funde con el azul de la ficha ---- */

export const Hero = styled.header`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  gap: 48px;
  min-height: 660px;
  padding: 100px clamp(20px, 7.5vw, 86px) 56px;
  background:
    linear-gradient(
      to bottom,
      rgba(29, 50, 83, 0) 30%,
      rgba(29, 50, 83, 0.72) 62%,
      rgba(29, 50, 83, 0.94) 88%,
      ${({ theme }) => theme.colors.primary} 100%
    ),
    url(${HERO_BG}) center top / cover no-repeat;

  ${media.md} {
    gap: 36px;
    min-height: 0;
    padding: 76px 20px 32px;
    background:
      linear-gradient(
        to bottom,
        rgba(29, 50, 83, 0) 80px,
        rgba(29, 50, 83, 0.9) 280px,
        ${({ theme }) => theme.colors.primary} 340px
      ),
      url(${HERO_BG}) 32% top / auto 340px no-repeat;
  }
`

export const GameLogo = styled.img`
  display: block;
  width: min(370px, 72%);
  height: auto;
  filter: drop-shadow(0 0 10px rgba(0, 40, 110, 0.8));
`

export const HeroRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 32px 64px;
  width: 100%;

  ${media.md} {
    flex-direction: column;
  }
`

export const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 680px;
`

export const Title = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  font-weight: 400;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.accent};
  -webkit-text-stroke: 0.6px currentColor;
`

export const IntroText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1rem, 1.4vw, 1.12rem);
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textPrimary};
`

export const Tags = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  flex-shrink: 0;
  gap: 26px;
  margin: 0;
  padding: 0;
  list-style: none;

  ${media.md} {
    flex-flow: row wrap;
    gap: 10px;
  }
`

export const Tag = styled.li`
  padding: 6px 20px;
  border: 2px solid ${({ theme }) => theme.colors.accent};
  border-radius: 20px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: nowrap;

  ${media.md} {
    padding: 4px 14px;
    font-size: 0.95rem;
  }
`

/* ---- Cuerpo, con la cuadrícula y la textura de la web ---- */

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  --cell: calc(100cqw / 13);
  gap: var(--cell);
  padding: 0 var(--cell) 80px;
  background-image:
    linear-gradient(${({ theme }) => theme.colors.grid} 2px, transparent 2px),
    linear-gradient(90deg, ${({ theme }) => theme.colors.grid} 2px, transparent 2px),
    url("${TEXTURE}");
  background-size: var(--cell) var(--cell), var(--cell) var(--cell), 1920px 1120px;
  background-position: 0 -1px, -1px 0, 0 0;

  ${media.md} {
    --cell: calc(100cqw / 8);
    padding: 0 calc(var(--cell) / 2) 44px;
    background-position: 0 -1px, calc(var(--cell) / 2 - 1px) 0, 0 0;
  }
`

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
`

// Ocupa un cuadro de alto: lo que va debajo empieza en la línea siguiente
export const SectionTitle = styled.h3`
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

export const StoryCard = styled.div`
  /* Nueve cuadros de ancho: uno menos por lado que el resto del contenido */
  width: calc(var(--cell) * 9);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.5em;
  padding: 36px clamp(20px, 5vw, 76px);
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 48px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.02rem, 1.6vw, 1.3rem);
  font-weight: 500;
  line-height: 1.3;
  text-align: center;
  color: ${({ theme }) => theme.colors.primary};

  p {
    margin: 0;
  }

  strong {
    font-size: 1.12em;
    font-weight: 700;
  }

  ${media.md} {
    width: 100%;
    padding: 28px 20px;
    border-radius: 28px;
    line-height: 1.45;
  }
`

export const FeatureColumns = styled.div`
  display: grid;
  grid-template-columns: repeat(2, calc(var(--cell) * 5));
  gap: var(--cell);
  width: 100%;

  ${media.md} {
    grid-template-columns: 1fr;
    gap: calc(var(--cell) / 2);
  }
`

export const FeatureColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: calc(var(--cell) / 2);
`

// Todas miden lo mismo (useGridSnap), con los títulos alineados por filas
export const FeatureCard = styled.article`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 38px 40px 20px;
  background: ${({ theme }) => theme.colors.primary};
  border: 3px solid ${({ theme }) => theme.colors.accent};
  border-radius: 30px;

  ${media.lg} {
    gap: 14px;
    padding: 24px 24px 14px;
  }

  ${media.md} {
    gap: 10px;
    padding: 30px 20px 12px;
    border-radius: 24px;
  }
`

export const FeatureTitle = styled.h4`
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.15rem, 1.8vw, 1.4rem);
  font-weight: 700;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.accent};

  svg {
    flex-shrink: 0;
  }
`

export const FeatureDesc = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1rem, 1.3vw, 1.1rem);
  line-height: 1.32;
  color: ${({ theme }) => theme.colors.textPrimary};
`

export const InfoRow = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: space-between;
  gap: 24px 32px;
  margin: calc(var(--cell) / -2) 0 0;

  ${media.md} {
    grid-template-columns: 1fr;
    margin: 0;
  }
`

export const InfoItem = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.12rem;
  line-height: 1.5;
  text-align: center;

  dt {
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.accent};
  }

  dd {
    margin: 0;
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`

export const Wishlist = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  margin-top: -28px;

  p {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.15rem;
    font-weight: 700;
    text-align: center;
    color: ${({ theme }) => theme.colors.accent};
  }

  ${media.md} {
    margin-top: 0;
  }
`

export const WishlistButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 22px 28px;
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 30px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.05rem, 2.2vw, 1.65rem);
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.primary};
  transition: background 0.2s ease, transform 0.2s ease;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
    transform: translateY(-3px);
  }

  ${media.md} {
    gap: 12px;
    padding: 16px 18px;
    border-radius: 22px;

    svg {
      width: 22px;
      height: 22px;
    }
  }
`
