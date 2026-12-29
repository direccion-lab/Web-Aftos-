import HERO_BG from '@assets/game-modal-bg.webp'
import { media } from '@theme/breakpoints'
import styled from 'styled-components'
import { GridContent, gridBackdrop } from '@/components/Modal/Modal.styled'

/* ---- Cabecera: el pueblo se difumina y deja ver la cuadrícula y la textura ---- */

export const Hero = styled.header`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  gap: 48px;
  min-height: 660px;
  padding: 100px clamp(20px, 7.5vw, 86px) 56px;

  /* Se hace transparente poco a poco, sin velo de color encima, como la ilustración
     de la página principal */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: url(${HERO_BG}) center top / cover no-repeat;
    mask-image: linear-gradient(
      to bottom,
      #000 34%,
      rgba(0, 0, 0, 0.9) 42%,
      rgba(0, 0, 0, 0.65) 52%,
      rgba(0, 0, 0, 0.35) 62%,
      rgba(0, 0, 0, 0.1) 74%,
      transparent 84%
    );
  }

  ${media.md} {
    gap: 36px;
    min-height: 0;
    padding: 76px 20px 32px;

    &::before {
      height: 340px;
      background: url(${HERO_BG}) 32% top / auto 340px no-repeat;
    }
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

/* ---- Cuerpo ---- */

// El fondo de cuadros sigue hacia arriba por detrás de la cabecera, un número entero
// de cuadros para que las líneas no se corten. Lo que sobresale de la ventana no se ve.
export const Body = styled(GridContent)`
  position: relative;
  z-index: 0;
  background: none;

  &::before {
    content: '';
    position: absolute;
    inset: calc(var(--cell) * -24) 0 0;
    z-index: -1;
    ${gridBackdrop}
  }
`

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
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
