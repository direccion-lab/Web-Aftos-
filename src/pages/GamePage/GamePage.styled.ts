import GAME_BG from '@assets/game-bg.webp'
import { media } from '@theme/breakpoints'
import styled from 'styled-components'
import { HandTitle } from '@/components/SectionTitle/SectionTitle'

// El título se lee mejor encima de la luna
export const Title = styled(HandTitle)`
  text-shadow: 0 0 14px ${({ theme }) => theme.colors.primary}, 0 0 4px ${({ theme }) => theme.colors.primary};
`

// Ocupa una fila de la cuadrícula: el título queda en el centro y la portada
// empieza justo en la línea de abajo
export const Heading = styled.div`
  display: grid;
  place-items: center;
  height: calc(100cqw / 15);
  text-align: center;

  ${media.md} {
    height: calc(100cqw / 6);
  }
`

export const Section = styled.div`
  width: 100%;
  padding: 24px 0 40px;

  ${media.md} {
    padding: 16px 0 32px;
  }
`

// Se alinea arriba para que la torre y la luna no se corten en pantallas anchas.
// Fondo con el pueblo de Afesis en azul, a sangre (de borde a borde)
// que se va haciendo transparente abajo para fundirse con el fondo de la web
export const Panel = styled.div`
  position: relative;
  isolation: isolate;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  container-type: inline-size;
  padding: clamp(48px, 7vw, 130px) 0 clamp(90px, 9vw, 150px);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: url(${GAME_BG}) center top / cover no-repeat;
    mask-image: linear-gradient(to bottom, transparent 0, #000 4%, #000 45%, rgba(0, 0, 0, 0.45) 75%, transparent 100%);
  }

  ${media.md} {
    padding: 40px 0 64px;

    &::before {
      background-size: auto 100%;
    }
  }
`

export const CoverButton = styled.button`
  position: relative;
  width: min(956px, 100% - 40px);
  aspect-ratio: 16 / 9;
  padding: 0;
  background: ${({ theme }) => theme.colors.primary};
  border: 4px solid ${({ theme }) => theme.colors.accent};
  border-radius: 36px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 0 40px rgba(251, 216, 86, 0.6);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.textPrimary};
    outline-offset: 6px;
  }

  ${media.md} {
    width: calc(100% - 24px);
    border-radius: 24px;
  }
`

export const Cover = styled.img`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
`

export const Discover = styled.span`
  position: absolute;
  left: 50%;
  bottom: 7%;
  transform: translateX(-50%);
  padding: 0.18em 1.2em;
  background: ${({ theme }) => theme.colors.primary};
  border: 4px solid ${({ theme }) => theme.colors.accent};
  border-radius: 26px;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: clamp(1.3rem, 3vw, 2.6rem);
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: nowrap;
  transition: background 0.2s ease;

  button:hover > & {
    background: ${({ theme }) => theme.colors.surface};
  }

  ${media.md} {
    border-width: 3px;
    border-radius: 18px;
  }
`
