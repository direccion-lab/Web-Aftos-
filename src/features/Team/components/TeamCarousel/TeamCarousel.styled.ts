import { media } from '@theme/breakpoints'
import styled from 'styled-components'

// Once cuadros del fondo: deja dos libres a cada lado. --cards es el número de
// tarjetas que se ven a la vez; el resto se desliza.
export const Wrapper = styled.div`
  --cards: 6;
  --gap: clamp(14px, 1.15vw, 32px);
  position: relative;
  width: calc(100cqw / 15 * 11);
  margin: 0 auto;

  ${media.xxl} {
    --cards: 4;
  }

  ${media.lg} {
    --cards: 3;
  }

  ${media.md} {
    --gap: 12px;
    width: 100%;
  }
`

export const Scroller = styled.div`
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding: 8px 0 12px;

  &::-webkit-scrollbar {
    display: none;
  }

  ${media.md} {
    padding: 8px 20px 12px;
    /* Se desliza libre, sin saltar de tarjeta en tarjeta */
    scroll-snap-type: none;
  }
`

export const Track = styled.div`
  display: flex;
  gap: var(--gap);

  ${media.md} {
    width: max-content;
    margin: 0 auto;
  }
`

export const Card = styled.article`
  flex-shrink: 0;
  width: calc((100% - var(--gap) * (var(--cards) - 1)) / var(--cards));
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.primary};
  border: 4px solid ${({ theme }) => theme.colors.accent};
  border-radius: 30px;
  overflow: hidden;
  scroll-snap-align: start;

  ${media.md} {
    /* Dos tarjetas y el principio de la tercera */
    width: clamp(136px, 37vw, 214px);
    border-width: 3px;
    border-radius: 24px;
  }
`

export const Photo = styled.div`
  position: relative;
  flex: none;
  aspect-ratio: 1.03;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.surface};

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    object-position: center top;
  }
`

export const Initials = styled.span`
  height: 100%;
  display: grid;
  place-items: center;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: 3rem;
  color: ${({ theme }) => theme.colors.accent};
`

export const Role = styled.p`
  margin: 0;
  padding: 7px 4px;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(0.68rem, 0.66vw, 1.05rem);
  font-weight: 700;
  line-height: 1.2;
  text-transform: uppercase;
  text-align: center;

  ${media.sm} {
    display: grid;
    place-items: center;
    min-height: 32px;
    padding: 4px;
    font-size: 0.62rem;
  }
`

export const Body = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 16px 16px 18px;

  ${media.sm} {
    padding: 12px 12px 14px;
  }
`

export const Name = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: clamp(1.05rem, 0.95vw, 1.5rem);
  font-weight: 400;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.textPrimary};

  ${media.sm} {
    font-size: 0.95rem;
  }
`

export const Line = styled.span`
  display: block;
  width: 96px;
  height: 3px;
  margin: 12px 0 14px;
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 2px;

  ${media.sm} {
    width: 64px;
    margin: 8px 0 10px;
  }
`

export const Quote = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: clamp(0.92rem, 0.82vw, 1.3rem);
  line-height: 1.25;
  color: ${({ theme }) => theme.colors.textPrimary};

  ${media.sm} {
    font-size: 0.82rem;
  }
`

export const Socials = styled.div`
  display: flex;
  justify-content: center;
  gap: 18px;
  margin-top: auto;
  padding-top: 18px;
`

export const SocialLink = styled.a`
  display: inline-flex;
  color: ${({ theme }) => theme.colors.textPrimary};
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-2px);
  }
`

export const Arrow = styled.button<{ $side: 'left' | 'right' }>`
  position: absolute;
  top: 50%;
  ${({ $side }) => ($side === 'left' ? 'right: calc(100% + 8px);' : 'left: calc(100% + 8px);')}
  z-index: 2;
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: 48px;
  height: 64px;
  padding: 0;
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.textPrimary};
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }

  ${media.md} {
    /* Se desliza con el dedo: la tarjeta cortada ya indica que hay más */
    display: none;
  }
`
