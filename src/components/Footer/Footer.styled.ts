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

  /* En el móvil la línea amarilla está a unos 130px: desde ahí es casi todo azul */
  ${media.md} {
    background-image:
      linear-gradient(
        180deg,
        rgba(29, 50, 83, 0.25) 0,
        rgba(29, 50, 83, 0.6) 60px,
        rgba(29, 50, 83, 0.94) 125px,
        ${({ theme }) => theme.colors.primary} 165px
      ),
      url(${FOOTER_BG});
  }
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
    padding: 24px 0 28px;
    display: grid;
    grid-template:
      'quote quote quote'
      'logo social email'
      'line line line'
      'base base base' / auto 1fr auto;
    align-items: center;
    gap: 16px clamp(8px, 3vw, 24px);

    &::before {
      content: '';
      grid-area: line;
      height: 2px;
      background: ${({ theme }) => theme.colors.accent};
      border-radius: 2px;
    }
  }
`

export const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;

  ${media.md} {
    display: contents;
  }
`

export const Quote = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: clamp(1.25rem, 1.35vw, 2.3rem);
  line-height: 1.15;
  color: ${({ theme }) => theme.colors.textPrimary};

  ${media.md} {
    grid-area: quote;
    padding-right: 56px;
    font-size: 1.15rem;
    text-wrap: balance;
  }
`

export const Copyright = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: clamp(1rem, 1.05vw, 1.8rem);
  color: ${({ theme }) => theme.colors.textPrimary};

  ${media.md} {
    grid-area: base;
    justify-self: start;
    max-width: 48%;
    font-size: 0.82rem;
    line-height: 1.3;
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

  ${media.md} {
    display: contents;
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

  ${media.md} {
    grid-area: logo;

    img {
      height: clamp(26px, 8vw, 46px);
    }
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

  ${media.md} {
    grid-area: social;
    justify-content: center;
    gap: clamp(6px, 1.9vw, 20px);

    svg {
      width: clamp(17px, 5vw, 26px);
    }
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

  ${media.md} {
    grid-area: email;
    font-size: clamp(0.64rem, 3.3vw, 1rem);
  }

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    text-decoration: underline;
  }
`

export const LegalLinks = styled.div`
  display: flex;
  gap: clamp(10px, 1.2vw, 32px);

  ${media.md} {
    grid-area: base;
    justify-self: end;
    align-items: flex-start;
    gap: clamp(8px, 3vw, 24px);
  }

  /* En ruso los nombres son más largos: van en su propia fila */
  ${media.sm} {
    &:lang(ru) {
      grid-row: 5;
      justify-self: stretch;
      justify-content: space-between;
    }
  }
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

  ${media.md} {
    min-width: 0;
    font-size: 0.76rem;
    line-height: 1.15;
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

  ${media.md} {
    grid-area: quote;
    justify-self: end;
    margin-right: calc(var(--size) * -0.17);
  }

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-3px);
  }
`
