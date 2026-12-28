import TEXTURE from '@assets/texture-bg.webp'
import { media } from '@theme/breakpoints'
import styled, { css, keyframes } from 'styled-components'

export const Section = styled.div`
  --strip: 40px;
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  container-type: inline-size;
  padding: var(--strip) 0 0;

  /* Franja entre el vídeo y la foto: solo azul y textura, sin cuadrícula */
  &::before {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    height: var(--strip);
    background: ${({ theme }) => theme.colors.primary} url("${TEXTURE}") 0 0 / 1920px 1120px;
  }

  ${media.md} {
    --strip: 28px;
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
// En vertical van tres cuadros justos desde la foto hasta el título del equipo
// (GridBackground), con los banners en el centro.
export const Pillars = styled.div`
  --cell: calc(100cqw / 15);
  --gap: calc(var(--cell) * 0.655);
  width: calc(var(--cell) * 11);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: center;
  box-sizing: border-box;
  margin: 0 auto;
  padding: 18px 0;

  ${media.md} {
    width: calc(100% - 24px);
    padding: 24px 0;
  }
`

export const Layer = styled.div<{ $active: boolean; $closed: boolean; $wideOnly: boolean }>`
  grid-area: 1 / 1;
  transform: ${({ $closed }) => ($closed ? 'translateY(var(--row-shift, 0px))' : 'none')};
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: var(--gap);
  visibility: ${({ $active }) => ($active ? 'visible' : 'hidden')};
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition:
    opacity 0.25s ease,
    visibility 0s ${({ $active }) => ($active ? '0s' : '0.25s')};

  ${media.md} {
    display: ${({ $wideOnly }) => ($wideOnly ? 'none' : 'flex')};
    flex-wrap: wrap;
    align-content: center;
    align-items: center;
    gap: 16px 8px;
  }
`

export const Word = styled.button<{ $accent: boolean }>`
  flex: 1 1 0;
  align-self: center;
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

type Side = 'left' | 'right'

// $side es el borde que se queda fijo: Misión crece hacia la derecha y Visión
// hacia la izquierda, con el mismo ancho que el primer y el tercer banner de
// Valores. Sin $side, el banner ocupa los tres huecos (Valores).
export const Opened = styled.div<{ $side?: Side }>`
  position: relative;
  min-width: 0;
  grid-column: ${({ $side }) => ($side ? 'auto' : '1 / -1')};

  ${media.md} {
    flex: 1 1 100%;
    width: auto;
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

  ${media.md} {
    position: static;
    flex: none;
    width: 44px;
    height: 44px;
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
  height: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--gap);

  /* En el móvil, las tres tarjetas se deslizan en horizontal */
  ${media.md} {
    height: auto;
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

const growRight = keyframes`
  from { right: calc(100% - 52px); }
`

const growLeft = keyframes`
  from { left: calc(100% - 52px); }
`

const appear = keyframes`
  from { opacity: 0; }
`

// Todos los banners miden lo mismo: 3,23 × 2,1 cuadros, como en la plantilla. Si
// un texto necesita más alto, crecen todos a la vez.
// El marco va en ::before para que se estire sin deformar ni recolocar el texto
export const Box = styled.div<{ $centered?: boolean; $growFrom?: Side }>`
  position: relative;
  isolation: isolate;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  min-height: calc(var(--cell) * 2.1);
  padding: clamp(16px, 1.1vw, 30px) clamp(16px, 1.5vw, 40px);
  text-align: ${({ $centered }) => ($centered ? 'center' : 'left')};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: ${({ theme }) => theme.colors.primary};
    border: 3px solid ${({ theme }) => theme.colors.accent};
    border-radius: 26px;
  }

  ${({ $growFrom }) =>
    $growFrom &&
    css`
      @media (prefers-reduced-motion: no-preference) {
        &::before {
          animation: ${$growFrom === 'left' ? growRight : growLeft} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        > * {
          animation: ${appear} 0.25s ease 0.25s both;
        }
      }
    `}

  ${media.lg} {
    padding: 18px 14px;
  }

  /* En Valores, los tres títulos quedan a la misma altura */
  ${({ $centered }) =>
    $centered &&
    css`
      justify-content: flex-start;
      padding-top: calc(var(--cell) * 0.42);
    `}

  ${media.md} {
    height: auto;
    min-height: 0;
    justify-content: flex-start;
    padding: 20px 18px;
  }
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
  font-size: clamp(0.85rem, 0.885vw, 1.6rem);
  line-height: 1.28;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.colors.textPrimary};

  ${media.lg} {
    font-size: 0.82rem;
  }

  ${media.md} {
    font-size: 0.94rem;
    line-height: 1.4;
    letter-spacing: 0;
  }

  & + & {
    margin-top: 1em;
  }
`
