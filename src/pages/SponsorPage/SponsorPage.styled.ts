import { media } from '@theme/breakpoints'
import styled from 'styled-components'

export const Section = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding-top: 40px;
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
    padding: 18px 16px;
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
    height: 48px;
    width: auto;
  }

  &:hover {
    opacity: 1;
    transform: translateY(-2px);
  }
`

export const Wordmark = styled.span`
  display: flex;
  flex-direction: column;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 2.2rem;
  line-height: 0.9;
  letter-spacing: 1px;
`

export const Kicker = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
`
