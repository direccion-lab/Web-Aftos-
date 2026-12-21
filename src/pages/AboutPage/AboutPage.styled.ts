import { fadeIn } from '@theme/animations'
import { media } from '@theme/breakpoints'
import styled from 'styled-components'

export const Section = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 56px 16px 24px;

  ${media.md} {
    padding: 40px 12px 16px;
  }
`

// Foto del equipo a todo lo ancho con la tarjeta amarilla encima
export const Banner = styled.div`
  position: relative;
  width: 100%;
  max-width: 1880px;
  min-height: clamp(380px, 33vw, 640px);
  display: flex;
  justify-content: flex-end;
  padding-right: 20%;
  border-radius: 40px;
  overflow: hidden;

  ${media.lg} {
    padding-right: 6%;
  }

  ${media.md} {
    min-height: 0;
    flex-direction: column;
    padding-right: 0;
    border-radius: 28px;
  }
`

export const Photo = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: saturate(0.85) brightness(0.92);

  ${media.md} {
    position: static;
    height: 220px;
  }
`

export const Card = styled.div`
  position: relative;
  align-self: flex-start;
  width: min(520px, 100%);
  padding: 36px 44px 44px;
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 0 0 40px 40px;
  color: ${({ theme }) => theme.colors.primary};

  ${media.md} {
    width: 100%;
    padding: 28px 24px 32px;
    border-radius: 0;
  }
`

export const CardTitle = styled.h2`
  margin: 0 0 22px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.8rem, 2.6vw, 2.6rem);
  font-weight: 800;
  line-height: 1.1;
  text-transform: uppercase;
  text-align: center;
`

export const CardText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1rem, 1.1vw, 1.15rem);
  font-weight: 400;
  line-height: 1.45;

  & + & {
    margin-top: 1.1em;
  }
`

export const Tabs = styled.div`
  width: 100%;
  max-width: 1160px;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-top: 56px;
  padding: 0 24px;

  ${media.md} {
    justify-content: center;
    gap: 8px;
    margin-top: 36px;
    padding: 0;
  }
`

export const Tab = styled.button<{ $active: boolean }>`
  padding: 6px 4px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.25rem, 3.4vw, 3.1rem);
  font-weight: 800;
  text-transform: uppercase;
  color: ${({ theme, $active }) => ($active ? theme.colors.accent : theme.colors.textPrimary)};
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 4px;
    border-radius: 8px;
  }

  ${media.md} {
    flex: 1;
    padding: 6px 2px;
  }
`

export const Panel = styled.div`
  width: 100%;
  max-width: 1160px;
  margin-top: 28px;
  padding: 0 24px;
  text-align: center;
  animation: ${fadeIn} 0.35s ease;

  ${media.md} {
    padding: 0 4px;
  }
`

export const PanelTitle = styled.h3`
  margin: 0 0 16px;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: clamp(1.3rem, 2vw, 1.8rem);
  font-weight: 400;
  color: ${({ theme }) => theme.colors.accent};
`

export const PanelText = styled.p`
  max-width: 880px;
  margin: 0 auto;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: clamp(1.05rem, 1.2vw, 1.2rem);
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textSecondary};
`

export const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  text-align: left;

  ${media.lg} {
    grid-template-columns: 1fr;
    max-width: 640px;
    margin: 0 auto;
  }
`

export const ValueCard = styled.div`
  padding: 24px 26px 26px;
  background: ${({ theme }) => theme.colors.primary};
  border: 3px solid ${({ theme }) => theme.colors.accent};
  border-radius: 26px;
`

export const ValueTitle = styled.h4`
  margin: 0 0 10px;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: 1.3rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.accent};
`

export const ValueText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.02rem;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.textSecondary};
`
