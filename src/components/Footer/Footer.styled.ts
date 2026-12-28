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

// Once cuadros de ancho, como el resto de la página: dos libres a cada lado.
// Los tamaños crecen con la pantalla para que la fila llene el ancho.
export const Inner = styled.div`
  width: calc(100% * 11 / 15);
  margin: 0 auto;
  padding: 28px 0 30px;
  display: flex;
  flex-direction: column;
  gap: 36px;

  ${media.md} {
    width: calc(100% - 40px);
    padding: 28px 0 32px;
    gap: 28px;
  }
`

export const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;

  ${media.md} {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`

export const Quote = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: clamp(1.25rem, 1.35vw, 2.3rem);
  line-height: 1.15;
  color: ${({ theme }) => theme.colors.textPrimary};
`

export const Copyright = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: clamp(1rem, 1.05vw, 1.8rem);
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
  gap: 12px;

  ${media.xl} {
    flex-wrap: wrap;
    justify-content: center;
    gap: 28px 36px;
  }
`

export const Divider = styled.span`
  flex-shrink: 0;
  width: 3px;
  height: clamp(32px, 2.1vw, 56px);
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
    height: clamp(46px, 2.9vw, 76px);
    width: auto;
    display: block;
  }
`

export const Socials = styled.div`
  display: flex;
  align-items: center;
  gap: clamp(14px, 1.3vw, 34px);

  svg {
    width: clamp(23px, 1.5vw, 40px);
    height: auto;
  }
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
  font-size: clamp(1rem, 1.05vw, 1.8rem);
  color: ${({ theme }) => theme.colors.textPrimary};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    text-decoration: underline;
  }
`

export const LegalLinks = styled.div`
  display: flex;
  gap: clamp(10px, 1.2vw, 32px);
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
  font-size: clamp(0.82rem, 0.8vw, 1.35rem);
  color: ${({ theme }) => theme.colors.textPrimary};

  svg {
    width: clamp(27px, 1.7vw, 44px);
    height: auto;
    color: ${({ theme }) => theme.colors.accent};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`

export const TopButton = styled.button`
  --size: clamp(46px, 2.9vw, 76px);
  /* El dibujo de la flecha deja aire a los lados: así su punta llega al margen */
  margin-right: calc(var(--size) * -0.17);
  display: grid;
  place-items: center;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textPrimary};
  transition: color 0.2s ease, transform 0.2s ease;

  svg {
    width: var(--size);
    height: auto;
  }

  ${media.xl} {
    margin-right: 0;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-3px);
  }
`
