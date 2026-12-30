import { media } from '@theme/breakpoints'
import styled from 'styled-components'
import { HandTitle } from '@/components/SectionTitle/SectionTitle'

export const Section = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  container-type: inline-size;
`

// Ocupa una fila de la cuadrícula, así la franja empieza justo en la línea de abajo
export const Heading = styled.div`
  display: grid;
  place-items: center;
  height: calc(100cqw / 15);

  ${media.md} {
    height: calc(100cqw / 6);
  }
`

export const Title = styled(HandTitle)`
  font-size: clamp(1.5rem, 2.5vw, 2.4rem);
`

// Franja azul con líneas amarillas arriba y abajo
export const Band = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 24px 72px;
  padding: 22px 24px;
  background: ${({ theme }) => theme.colors.primary};
  border-top: 4px solid ${({ theme }) => theme.colors.accent};
  border-bottom: 4px solid ${({ theme }) => theme.colors.accent};

  ${media.md} {
    padding: 11px 16px;
  }
`

export const SponsorLink = styled.a`
  display: inline-flex;
  align-items: center;
  color: ${({ theme }) => theme.colors.textPrimary};
  text-decoration: none;
  opacity: 0.95;
  transition: opacity 0.2s ease, transform 0.2s ease;

  img {
    width: min(240px, 60vw);
    height: auto;

    ${media.md} {
      width: 136px;
    }
  }

  &:hover {
    opacity: 1;
    transform: translateY(-2px);
  }
`
