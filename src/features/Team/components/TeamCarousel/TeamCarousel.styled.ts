import { media } from '@theme/breakpoints'
import styled from 'styled-components'

export const Wrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 1640px;
  margin: 0 auto;
  padding: 0 56px;

  ${media.md} {
    padding: 0;
  }
`

export const Scroller = styled.div`
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding: 8px 4px 12px;

  &::-webkit-scrollbar {
    display: none;
  }

  ${media.md} {
    padding: 8px 20px 12px;
    scroll-padding: 0 20px;
  }
`

// Ancho justo: si caben todas, quedan centradas; si no, se desliza
export const Track = styled.div`
  display: flex;
  gap: clamp(16px, 1.25vw, 24px);
  width: max-content;
  margin: 0 auto;

  ${media.md} {
    gap: 16px;
  }
`

// Las seis tarjetas caben a la vez desde 1440px de ancho
export const Card = styled.article`
  flex-shrink: 0;
  width: clamp(200px, calc((100vw - 240px) / 6), 232px);
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.primary};
  border: 4px solid ${({ theme }) => theme.colors.accent};
  border-radius: 30px;
  overflow: hidden;
  scroll-snap-align: start;

  ${media.md} {
    width: 214px;
  }
`

export const Photo = styled.div`
  height: 218px;
  background: ${({ theme }) => theme.colors.surface};

  img {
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
  padding: 7px 6px;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1.2;
  text-transform: uppercase;
  text-align: center;
`

export const Body = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 16px 16px 18px;
`

export const Name = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: 1.15rem;
  font-weight: 400;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.textPrimary};
`

export const Line = styled.span`
  display: block;
  width: 96px;
  height: 3px;
  margin: 12px 0 14px;
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 2px;
`

export const Quote = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: 1rem;
  line-height: 1.25;
  color: ${({ theme }) => theme.colors.textPrimary};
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
  ${({ $side }) => ($side === 'left' ? 'left: 0;' : 'right: 0;')}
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
    width: 40px;
    height: 56px;
    background: ${({ theme }) => theme.colors.overlay};
    border-radius: 12px;
    ${({ $side }) => ($side === 'left' ? 'left: 4px;' : 'right: 4px;')}
  }
`
