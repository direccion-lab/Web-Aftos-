import FOOTER_BG from '@assets/footer-bg.webp'
import { media } from '@theme/breakpoints'
import styled from 'styled-components'

// La parte baja de la portada del juego, teñida de azul y fundida hacia abajo
export const FooterWrapper = styled.footer`
  width: 100%;
  background:
    linear-gradient(
      180deg,
      rgba(29, 50, 83, 0.55) 0%,
      rgba(29, 50, 83, 0.75) 55%,
      ${({ theme }) => theme.colors.primary} 100%
    ),
    url(${FOOTER_BG}) center top / cover no-repeat;
  background-color: ${({ theme }) => theme.colors.primary};
`

export const Inner = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: 40px 24px 72px;
  display: flex;
  flex-direction: column;
  gap: clamp(56px, 8vw, 110px);

  ${media.md} {
    padding: 36px 20px 48px;
    gap: 40px;
  }
`

export const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;

  ${media.md} {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`

export const Quote = styled.p`
  max-width: 470px;
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: clamp(1.5rem, 2.3vw, 2.2rem);
  line-height: 1.15;
  color: ${({ theme }) => theme.colors.textPrimary};
`

export const Copyright = styled.p`
  margin: 6px 0 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.15rem;
  color: ${({ theme }) => theme.colors.textPrimary};

  ${media.md} {
    order: 2;
    font-size: 1rem;
  }
`

export const BottomRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;

  ${media.xl} {
    flex-wrap: wrap;
    justify-content: center;
    gap: 28px 36px;
  }
`

export const Divider = styled.span`
  flex-shrink: 0;
  width: 3px;
  height: 56px;
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 2px;

  ${media.xl} {
    display: none;
  }
`

export const LogoButton = styled.button`
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;

  img {
    height: 64px;
    width: auto;
    display: block;
  }
`

export const Socials = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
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

export const Email = styled.a`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.15rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    text-decoration: underline;
  }
`

export const LegalLinks = styled.div`
  display: flex;
  gap: 20px;
`

export const LegalLink = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 64px;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textPrimary};

  svg {
    color: ${({ theme }) => theme.colors.accent};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`

export const TopButton = styled.button`
  display: grid;
  place-items: center;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textPrimary};
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-3px);
  }
`
