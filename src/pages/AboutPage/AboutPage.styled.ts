import { media } from '@theme/breakpoints'
import styled, { css, keyframes } from 'styled-components'

export const Section = styled.div`
  --cell: calc(100cqw / 15);
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  container-type: inline-size;
`

// Texto a la izquierda y fotos a la derecha, con dos cuadros libres a cada lado.
// En tablet y móvil, las fotos pasan debajo del texto.
// Un cuadro libre por arriba, cuatro de contenido y otro libre antes de los pilares
export const Intro = styled.div`
  --cell: calc(100cqw / 15);
  width: calc(var(--cell) * 11);
  min-height: calc(var(--cell) * 4);
  margin-top: var(--cell);
  display: grid;
  grid-template-columns: calc(var(--cell) * 5) calc(var(--cell) * 5.75);
  justify-content: space-between;
  align-items: center;

  ${media.lg} {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: 40px;
    margin: 48px 0 24px;
  }

  ${media.md} {
    width: calc(100% - 48px);
    gap: 32px;
    margin-top: 36px;
  }
`

// Título y texto se apoyan en las líneas del fondo, como en un cuaderno: el título en la
// primera, y cada cuatro renglones (de un cuarto de cuadro) uno descansa en la siguiente.
// 0.728em es la altura de mayúscula de Inter: con ella se sabe dónde cae la base de la letra.
export const IntroCopy = styled.div`
  --leading: max(1.5em, calc(var(--cell) * 0.25));
  align-self: start;
`

export const IntroTitle = styled.h2`
  display: flex;
  align-items: flex-end;
  height: var(--cell);
  margin: 0;

  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.8rem, 2.4vw, 3.8rem);
  font-weight: 800;
  line-height: 0.728;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};

  ${media.lg} {
    height: auto;
    margin-bottom: 18px;
    line-height: 1.1;
  }
`

export const IntroText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: calc(clamp(1rem, 1vw, 1.6rem) - 1pt);
  font-weight: 400;
  line-height: var(--leading);
  color: ${({ theme }) => theme.colors.textPrimary};

  ${media.lg} {
    font-size: 1rem;
  }

  /* La base del primer renglón, medio cuadro por debajo de la del título */
  h2 + & {
    margin-top: calc(var(--cell) * 0.5 - (var(--leading) + 0.728em) / 2);

    ${media.lg} {
      margin-top: 0;
    }
  }

  & + & {
    margin-top: calc(var(--cell) * 0.25);

    ${media.lg} {
      margin-top: 1em;
    }
  }
`

// Las medidas de las fotos son relativas a este bloque (cqw): el conjunto se
// encoge entero sin descolocarse
export const Photos = styled.div`
  justify-self: end;
  width: 80%;
  /* Las esquinas de las fotos giradas no pasan de los dos cuadros de margen */
  margin-right: calc(var(--cell) * 0.07);
  container-type: inline-size;

  ${media.lg} {
    justify-self: center;
    margin-right: 0;
    max-width: 440px;
  }
`

export const PhotoStack = styled.div`
  position: relative;
  height: 87cqw;
`

// Foto pegada con cinta amarilla
export const Snapshot = styled.div<{ $left: number; $top: number; $tilt: number }>`
  position: absolute;
  left: ${({ $left }) => $left}cqw;
  top: ${({ $top }) => $top}cqw;
  width: 46cqw;
  height: 44.6cqw;
  padding: 1.9cqw;
  background: #fff;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.4);
  transform: rotate(${({ $tilt }) => $tilt}deg);

  img {
    display: block;
    width: 100%;
    height: 37cqw;
    object-fit: cover;
  }

  &::after {
    content: '';
    position: absolute;
    top: -2.2cqw;
    left: 50%;
    width: 15cqw;
    height: 4.4cqw;
    background: ${({ theme }) => theme.colors.accent};
    opacity: 0.88;
    transform: translateX(-50%) rotate(-3deg);
  }
`

// Fila MISIÓN · VALORES · VISIÓN: al pulsar, la palabra se cambia por su banner.
// Se mide en cuadros del fondo (--cell): deja dos a cada lado y reparte los once
// del centro en tres huecos iguales, los mismos para las palabras y los banners.
// En vertical van tres cuadros justos desde «Sobre nosotros» hasta el título del equipo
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
    padding: 24px 0 40px;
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

  /* En el móvil, las palabras van apiladas a la derecha y el banner abierto ocupa
     el sitio de la suya: solo cuenta el alto de lo que se ve */
  ${media.md} {
    display: ${({ $active, $wideOnly }) => ($active && !$wideOnly ? 'flex' : 'none')};
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    transform: none;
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
  position: relative;
  isolation: isolate;
  transition: color 0.2s ease;

  /* Marco con luz amarilla, como la portada del juego: la luz sale del borde
     y las letras quedan limpias */
  &::before {
    content: '';
    position: absolute;
    inset: calc(var(--cell) * -0.12) 10%;
    z-index: -1;
    background: ${({ theme }) => theme.colors.primary};
    border: 3px solid ${({ theme }) => theme.colors.accent};
    border-radius: 26px;
    box-shadow: 0 0 40px rgba(251, 216, 86, 0.6);
    opacity: 0;
    transition: opacity 0.25s ease;
    pointer-events: none;
  }

  &:focus-visible {
    outline: none;
  }

  &:hover::before,
  &:focus-visible::before {
    opacity: 1;
  }

  &:hover,
  &:focus-visible {
    color: ${({ theme }) => theme.colors.accent};
  }

  ${media.md} {
    flex: none;
    align-self: flex-end;
    padding: 0 12px;
    font-size: clamp(2.6rem, 14.5vw, 6rem);
    line-height: 1.05;

    &::before {
      inset: 0;
      border-radius: 16px;
    }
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
    width: 100%;
    margin: 8px 0;
    display: flex;
    align-items: flex-start;
    gap: 6px;
  }
`

// La X queda fuera del banner, en el hueco de su derecha. En Valores, el del medio
export const CloseButton = styled.button<{ $middle: boolean }>`
  --box-end: ${({ $middle }) => ($middle ? '(200% - var(--gap)) / 3' : '100%')};
  position: absolute;
  top: 0;
  left: calc(var(--box-end) + var(--cell) * 0.1);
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
