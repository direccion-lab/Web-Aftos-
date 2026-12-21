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

// Fila MISIÓN · VALORES · VISIÓN: al pulsar, la palabra se cambia por su banner
export const Pillars = styled.div`
  width: 100%;
  max-width: 1160px;
  min-height: 140px;
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 48px;

  ${media.md} {
    flex-wrap: wrap;
    gap: 16px 8px;
    min-height: 0;
    margin-top: 32px;
  }
`

export const Word = styled.button<{ $accent: boolean }>`
  flex: 1 1 0;
  padding: 6px 4px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.25rem, 3.4vw, 3.1rem);
  font-weight: 800;
  text-transform: uppercase;
  color: ${({ theme, $accent }) => ($accent ? theme.colors.accent : theme.colors.textPrimary)};
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 4px;
    border-radius: 8px;
  }
`

export const Opened = styled.div<{ $wide?: boolean }>`
  flex: ${({ $wide }) => ($wide ? '1 1 100%' : '1 1 0')};
  display: flex;
  align-items: flex-start;
  gap: 10px;
  animation: ${fadeIn} 0.3s ease;

  ${media.md} {
    flex-basis: 100%;
  }
`

export const CloseButton = styled.button`
  flex: none;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-top: -6px;
  padding: 0;
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.textPrimary};
  cursor: pointer;
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    transform: rotate(90deg);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.accent};
    border-radius: 8px;
  }
`

export const ValuesGrid = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(16px, 4vw, 56px);

  ${media.lg} {
    grid-template-columns: 1fr;
  }
`

export const Box = styled.div<{ $centered?: boolean }>`
  flex: 1;
  padding: 26px clamp(18px, 2.2vw, 30px);
  background: ${({ theme }) => theme.colors.primary};
  border: 3px solid ${({ theme }) => theme.colors.accent};
  border-radius: 26px;
  text-align: ${({ $centered }) => ($centered ? 'center' : 'left')};
`

export const BoxTitle = styled.h3`
  margin: 0 0 10px;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: 1.15rem;
  font-weight: 400;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
`

export const BoxText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.98rem;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textPrimary};

  & + & {
    margin-top: 1em;
  }
`
