import { media } from '@theme/breakpoints'
import styled from 'styled-components'

export const Section = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  container-type: inline-size;
  padding: 40px 0 0;

  ${media.md} {
    padding: 28px 0 0;
  }
`

// Foto del equipo a sangre (de borde a borde) con la tarjeta amarilla encima
export const Banner = styled.div`
  position: relative;
  width: 100%;
  min-height: clamp(380px, 33vw, 680px);
  display: flex;
  justify-content: flex-end;
  padding-right: 20%;
  overflow: hidden;

  ${media.lg} {
    padding-right: 6%;
  }

  ${media.md} {
    min-height: 0;
    flex-direction: column;
    padding-right: 0;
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

// Fila MISIÓN · VALORES · VISIÓN: al pulsar, la palabra se cambia por su banner.
// Se mide en cuadros del fondo (--cell): deja dos a cada lado y reparte los once
// del centro en tres huecos iguales, los mismos para las palabras y los banners.
export const Pillars = styled.div`
  --cell: calc(100cqw / 15);
  --gap: calc(var(--cell) * 0.655);
  width: calc(var(--cell) * 11);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  margin: calc(var(--cell) * 0.3) auto 0;

  ${media.lg} {
    --cell: calc(100cqw / 10);
    --gap: 20px;
    width: calc(var(--cell) * 8);
    margin-top: 40px;
  }

  ${media.md} {
    width: calc(100% - 24px);
    margin-top: 28px;
  }
`

export const Layer = styled.div<{ $active: boolean; $wideOnly: boolean }>`
  grid-area: 1 / 1;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--gap);
  align-items: center;
  visibility: ${({ $active }) => ($active ? 'visible' : 'hidden')};
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition:
    opacity 0.25s ease,
    visibility 0s ${({ $active }) => ($active ? '0s' : '0.25s')};

  ${media.lg} {
    display: ${({ $wideOnly }) => ($wideOnly ? 'none' : 'flex')};
    flex-wrap: wrap;
    align-content: center;
    gap: 16px 8px;
  }
`

export const Word = styled.button<{ $accent: boolean }>`
  flex: 1 1 0;
  padding: 6px 4px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.25rem, 2.7vw, 4rem);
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
  position: relative;
  min-width: 0;
  grid-column: ${({ $wide }) => ($wide ? '1 / -1' : 'auto')};

  ${media.lg} {
    flex: 1 1 100%;
  }

  ${media.md} {
    display: flex;
    align-items: flex-start;
    gap: 6px;
  }
`

// La X queda fuera del banner, en el hueco de la derecha
export const CloseButton = styled.button`
  position: absolute;
  top: 0;
  left: calc(100% + var(--cell) * 0.1);
  display: grid;
  place-items: center;
  width: calc(var(--cell) * 0.46);
  height: calc(var(--cell) * 0.46);
  padding: 0;

  svg {
    width: 100%;
    height: 100%;
  }

  ${media.lg} {
    width: 44px;
    height: 44px;
  }

  ${media.md} {
    position: static;
    flex: none;
  }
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
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--gap);

  /* En el móvil, las tres tarjetas se deslizan en horizontal */
  ${media.md} {
    display: flex;
    gap: 12px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }

    > div {
      flex: 0 0 84%;
      scroll-snap-align: start;
    }
  }
`

export const Box = styled.div<{ $centered?: boolean }>`
  flex: 1;
  padding: clamp(18px, 1.5vw, 34px) clamp(16px, 1.6vw, 40px);
  background: ${({ theme }) => theme.colors.primary};
  border: 3px solid ${({ theme }) => theme.colors.accent};
  border-radius: 26px;
  text-align: ${({ $centered }) => ($centered ? 'center' : 'left')};
`

export const BoxTitle = styled.h3`
  margin: 0 0 10px;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: clamp(1.05rem, 1.05vw, 1.5rem);
  font-weight: 400;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
`

export const BoxText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(0.94rem, 0.92vw, 1.35rem);
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textPrimary};

  & + & {
    margin-top: 1em;
  }
`
