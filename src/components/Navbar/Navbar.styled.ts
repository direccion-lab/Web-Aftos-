import { media } from '@theme/breakpoints'
import styled from 'styled-components'

export const NavWrapper = styled.header`
  position: fixed;
  top: 22px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  width: min(920px, calc(100% - 32px));

  ${media.md} {
    top: 12px;
    width: calc(100% - 24px);
  }
`

// Columnas laterales iguales: los enlaces quedan en el centro exacto de la barra
// aunque el logo y el botón de idioma no midan lo mismo
export const Nav = styled.nav`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  height: 62px;
  padding: 0 22px;
  background: ${({ theme }) => theme.colors.primary};
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);

  ${media.md} {
    grid-template-columns: auto 1fr;
    height: 56px;
    padding: 0 10px 0 16px;
  }
`

export const LogoButton = styled.button`
  justify-self: start;
  display: flex;
  align-items: center;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;

  img {
    display: block;
    height: 40px;
    width: auto;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 4px;
    border-radius: 4px;
  }
`

export const Links = styled.div`
  justify-self: center;
  display: flex;
  align-items: center;
  gap: clamp(20px, 4vw, 52px);

  ${media.md} {
    display: none;
  }
`

export const NavLink = styled.button`
  padding: 8px 2px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.3px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textPrimary};
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover,
  &:focus-visible {
    color: ${({ theme }) => theme.colors.accent};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 4px;
    border-radius: 4px;
  }
`

export const Right = styled.div`
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 6px;
`

export const LangWrapper = styled.div`
  position: relative;
`

export const LangButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 6px 14px;
  font-family: ${({ theme }) => theme.fonts.hand};
  -webkit-text-stroke: 0.7px currentColor; /* Delius solo tiene un grosor */
  font-size: 1rem;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.primary};
  background: ${({ theme }) => theme.colors.accent};
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }

  /* En el móvil, solo el nombre del idioma */
  ${media.md} {
    > :first-child {
      display: none !important; /* la bandera lleva sus estilos en línea */
    }
  }
`

export const LangMenu = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  min-width: 160px;
  padding: 6px;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.primary};
  border: 2px solid ${({ theme }) => theme.colors.accent};
  border-radius: 12px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
`

export const LangOption = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 8px 12px;
  font-family: ${({ theme }) => theme.fonts.hand};
  -webkit-text-stroke: 0.7px currentColor; /* Delius solo tiene un grosor */
  font-size: 1rem;
  text-align: left;
  color: ${({ theme }) => theme.colors.textPrimary};
  background: none;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  &[aria-pressed='true'] {
    color: ${({ theme }) => theme.colors.accent};
  }

  &:hover,
  &:focus-visible {
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`

export const MenuButton = styled.button`
  display: none;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.accent};
  background: none;
  border: none;
  border-radius: 10px;
  cursor: pointer;

  ${media.md} {
    display: flex;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
  }
`

export const MobileMenu = styled.div`
  display: none;
  margin-top: 8px;
  padding: 8px;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.primary};
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);

  ${media.md} {
    display: flex;
  }
`

export const MobileLink = styled.button`
  min-height: 48px;
  padding: 12px 14px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.05rem;
  font-weight: 700;
  text-align: left;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textPrimary};
  background: none;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    color: ${({ theme }) => theme.colors.accent};
    background: rgba(255, 255, 255, 0.05);
  }
`
