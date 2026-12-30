import HERO_BG from '@assets/game-modal-bg.webp'
import { media } from '@theme/breakpoints'
import styled, { css } from 'styled-components'
import { GridContent, gridBackdrop } from '@/components/Modal/Modal.styled'

/* ---- Cabecera: el pueblo se difumina y deja ver la cuadrícula y la textura ---- */

export const Hero = styled.header`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  gap: 48px;
  min-height: 660px;
  /* Las líneas de la cuadrícula se cuentan desde el borde de abajo */
  --cell: calc(100cqw / 13);
  padding: 100px var(--cell) var(--cell);

  /* Se hace transparente poco a poco, sin velo de color encima, como la ilustración
     de la página principal */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: url(${HERO_BG}) center top / cover no-repeat;
    mask-image: linear-gradient(
      to bottom,
      #000 24%,
      rgba(0, 0, 0, 0.9) 32%,
      rgba(0, 0, 0, 0.65) 42%,
      rgba(0, 0, 0, 0.35) 52%,
      rgba(0, 0, 0, 0.1) 63%,
      transparent 73%
    );
  }

  ${media.md} {
    min-height: 0;
    padding: 158px calc(var(--cell) / 2) 28px;
    --cell: calc(100cqw / 8);

    &::before {
      height: 340px;
      background: url(${HERO_BG}) 32% top / cover no-repeat;
    }
  }
`

export const GameLogo = styled.img`
  display: block;
  width: min(370px, 72%);
  height: auto;
  filter: drop-shadow(0 0 10px rgba(0, 40, 110, 0.8));

  /* En el móvil basta con el título, sobre la ilustración */
  ${media.md} {
    display: none;
  }
`

// El título se apoya en una línea de la cuadrícula; el texto y las etiquetas, en la que
// está dos filas más abajo
export const HeroInfo = styled.div`
  width: 100%;
`

export const Title = styled.h2`
  display: flex;
  align-items: flex-end;
  height: var(--cell);
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.hand};
  /* En español ocupa cinco cuadros de ancho, como el texto */
  font-size: calc(var(--cell) * 0.4075);
  font-weight: 400;
  /* Con este interlineado, la base de las letras de Delius cae en el borde de abajo */
  line-height: 0.74;
  color: ${({ theme }) => theme.colors.accent};
  -webkit-text-stroke: 0.6px currentColor;

  ${media.md} {
    height: auto;
    margin-bottom: 10px;
    font-size: clamp(1.3rem, 6.4cqw, 2rem);
    line-height: 1.2;
  }
`

export const HeroRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, calc(var(--cell) * 5)) auto;
  justify-content: space-between;
  align-content: end;
  gap: 24px;
  position: relative;
  /* El aire de debajo del último renglón */
  top: 4px;
  min-height: calc(var(--cell) * 2);

  /* Con cuadros más pequeños, el texto necesita más ancho */
  ${media.lg} {
    grid-template-columns: minmax(0, calc(var(--cell) * 7)) auto;
    padding-top: 14px;
  }

  ${media.md} {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    top: 0;
    min-height: 0;
    padding-top: 0;
  }
`

// Cinco cuadros del fondo de ancho
export const IntroText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  /* Crece con los cuadros: así parte los renglones igual con o sin barra de desplazamiento */
  font-size: clamp(0.95rem, calc(var(--cell) * 0.193), calc(1.12rem - 1pt));
  line-height: 1.35;
  color: ${({ theme }) => theme.colors.textPrimary};

  ${media.md} {
    font-size: 1rem;
  }
`

// El texto marca el alto: la primera etiqueta empieza donde sus letras, la última acaba en
// su último renglón y la otra queda en el centro (5px es el aire de cada renglón)
export const Tags = styled.ul`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  gap: 8px;
  margin: 0;
  padding: 5px 0;
  list-style: none;

  ${media.md} {
    flex-flow: row wrap;
    gap: 6px;
    width: 100%;
    padding: 0;
  }
`

export const Tag = styled.li`
  padding: 4px 20px;
  background: ${({ theme }) => theme.colors.primary};
  border: 2px solid ${({ theme }) => theme.colors.accent};
  border-radius: 20px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: nowrap;

  ${media.md} {
    flex: 1 1 auto;
    padding: 4px 6px;
    border-radius: 9px;
    font-size: clamp(0.78rem, 3.5cqw, 0.95rem);
    text-align: center;

    &:last-child {
      order: -1;
    }
  }
`

/* ---- Cuerpo ---- */

// El fondo de cuadros sigue hacia arriba por detrás de la cabecera, un número entero
// de cuadros para que las líneas no se corten. Lo que sobresale de la ventana no se ve.
export const Body = styled(GridContent)`
  position: relative;
  z-index: 0;
  background: none;

  &::before {
    content: '';
    position: absolute;
    inset: calc(var(--cell) * -24) 0 0;
    z-index: -1;
    ${gridBackdrop}
  }
`

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
`

// Cinta adhesiva amarilla, como la de las fotos de «Sobre nosotros»
const tape = css`
  content: '';
  position: absolute;
  left: 50%;
  background: ${({ theme }) => theme.colors.accent};
`

// Nota de papel pegada con cinta. Ocupa nueve cuadros de ancho y un número entero de alto
// (useGridSnap); la foto de Dimas sobresale por la derecha.
export const StoryNote = styled.div`
  position: relative;
  width: calc(var(--cell) * 9);
  padding: 56px calc(var(--cell) * 0.65) 40px;
  background: #f7f0de;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.42);
  transform: rotate(-1deg);
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: clamp(1.08rem, 1.6vw, 1.22rem);
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.primary};
  -webkit-text-stroke: 0.25px currentColor;

  &::before {
    ${tape}
    top: calc(var(--cell) * -0.14);
    width: 170px;
    height: 38px;
    opacity: 0.92;
    transform: translateX(-50%) rotate(-2deg);
  }

  p {
    margin: 0 0 0.95em;
  }

  ${media.md} {
    width: 100%;
    padding: 26px 20px 24px;
    transform: rotate(-0.8deg);
    font-size: 1rem;
    line-height: 1.42;

    &::before {
      display: none;
    }
  }
`

// En móvil el título va dentro de la nota, junto a la foto, como la cabecera de una ficha
export const StoryTitle = styled.div`
  ${media.md} {
    display: none;
  }
`

export const StoryHead = styled.div`
  display: contents;

  ${media.md} {
    display: flex;
    align-items: center;
    gap: 20px;
    margin: 0 0 20px -34px;
  }
`

export const StoryHeading = styled.div`
  display: none;

  ${media.md} {
    display: block;
    font-size: 0.95rem;
  }

  h3 {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: clamp(1.3rem, 7.2vw, 2.4rem);
    font-weight: 800;
    line-height: 1;
    text-transform: uppercase;
    -webkit-text-stroke: 0;

    &::after {
      content: '';
      display: block;
      width: 64px;
      height: 4px;
      margin: 10px 0;
      border-radius: 2px;
      background: ${({ theme }) => theme.colors.accent};
    }
  }
`

export const StoryPhoto = styled.figure`
  position: relative;
  float: right;
  width: calc(var(--cell) * 2.8);
  margin: 6px calc(var(--cell) * -1.15) 14px 34px;
  padding: 10px 10px 0;
  background: #fff;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.4);
  transform: rotate(5deg);

  img {
    display: block;
    width: 100%;
    height: auto;
  }

  &::after {
    ${tape}
    top: -12px;
    width: 92px;
    height: 26px;
    opacity: 0.88;
    transform: translateX(-50%) rotate(-3deg);
  }

  ${media.md} {
    float: none;
    flex: none;
    width: clamp(112px, 35.4vw, 190px);
    margin: -38px 0 0;
    padding: 7px 7px 24px;
    transform: rotate(-5deg);

    &::after {
      top: -9px;
      width: 62px;
      height: 19px;
    }
  }
`

// El nombre, escrito a mano en el borde blanco de la foto
export const PhotoName = styled.figcaption`
  display: grid;
  place-items: center;
  height: 52px;
  font-family: 'Reenie Beanie', ${({ theme }) => theme.fonts.hand};
  font-size: 3.2rem;
  line-height: 1;
  -webkit-text-stroke: 0.4px currentColor;
  color: ${({ theme }) => theme.colors.primary};
  transform: rotate(-3deg);

  ${media.lg} {
    height: 46px;
    font-size: 2.6rem;
  }

  ${media.md} {
    display: none;
  }
`

// Subrayada con rotulador
export const StoryQuestion = styled.strong`
  font-size: 1.45em;
  font-weight: 400;
  line-height: 1.35;
  -webkit-text-stroke: 0.8px currentColor;
  background: linear-gradient(
    transparent 58%,
    ${({ theme }) => theme.colors.accent} 58%,
    ${({ theme }) => theme.colors.accent} 92%,
    transparent 92%
  );
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
`

export const FeatureColumns = styled.div`
  display: grid;
  grid-template-columns: repeat(2, calc(var(--cell) * 5));
  gap: var(--cell);
  width: 100%;

  /* En el móvil, un solo recuadro con las seis características en lista */
  ${media.md} {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 16px;
    padding: 24px 18px;
    background: ${({ theme }) => theme.colors.primary};
    border: 3px solid ${({ theme }) => theme.colors.accent};
    border-radius: 24px;
  }
`

export const FeatureColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: calc(var(--cell) / 2);

  ${media.md} {
    display: contents;
  }
`

// Todas miden lo mismo (useGridSnap), con los títulos alineados por filas
// $order: su sitio en la lista del móvil
export const FeatureCard = styled.article<{ $order: number }>`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 38px 40px 20px;
  background: ${({ theme }) => theme.colors.primary};
  border: 3px solid ${({ theme }) => theme.colors.accent};
  border-radius: 30px;

  ${media.lg} {
    gap: 14px;
    padding: 24px 24px 14px;
  }

  ${media.md} {
    order: ${({ $order }) => $order};
    display: block;
    position: relative;
    /* Aquí no se igualan los altos (useGridSnap) */
    min-height: 0 !important;
    padding: 0 0 0 38px;
    border: none;
    border-radius: 0;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1rem;
    line-height: 1.32;
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`

export const FeatureTitle = styled.h4`
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.15rem, 1.8vw, 1.4rem);
  font-weight: 700;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.accent};

  svg {
    flex-shrink: 0;
  }

  /* «Explora Valdejara: recorre sus calles…», todo seguido */
  ${media.md} {
    display: inline;
    font-size: inherit;
    font-weight: 600;
    line-height: inherit;
    color: inherit;

    &::after {
      content: ': ';
    }

    svg {
      position: absolute;
      top: 0;
      left: 0;
      width: 24px;
      height: 24px;
      color: ${({ theme }) => theme.colors.accent};
    }
  }
`

export const FeatureDesc = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1rem, 1.3vw, 1.1rem);
  line-height: 1.32;
  color: ${({ theme }) => theme.colors.textPrimary};

  /* El texto llega en minúscula, para el móvil. Solo actúa cuando es un bloque */
  &::first-letter {
    text-transform: uppercase;
  }

  ${media.md} {
    display: inline;
    font-size: inherit;
  }
`

// Franja de lado a lado, como la de Sponsors: ocupa justo una fila de cuadros y sus líneas
// amarillas tienen el grosor del marco de la ventana
export const InfoRow = styled.dl`
  display: grid;
  /* Los lados miden lo mismo, así el texto de en medio queda en el centro de la ventana */
  grid-template-columns: 1fr auto 1fr;
  justify-items: center;
  gap: 24px 32px;
  align-content: center;
  box-sizing: border-box;
  min-height: var(--cell);
  margin: calc(var(--cell) * -1) calc(var(--cell) * -1) 0;
  padding: 0 var(--cell);
  background: ${({ theme }) => theme.colors.primary};
  border: solid ${({ theme }) => theme.colors.accent};
  border-width: 3px 0;

  > :first-child {
    justify-self: start;
  }

  > :last-child {
    justify-self: end;
  }

  ${media.md} {
    grid-template-columns: 1fr;
    justify-items: start;
    gap: 10px;
    min-height: calc(var(--cell) * 2);
    margin: 0 calc(var(--cell) / -2);
    padding: 0 calc(var(--cell) / 2);

    > :last-child {
      justify-self: start;
    }
  }

  ${media.xs} {
    min-height: calc(var(--cell) * 3);
  }
`

export const InfoItem = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.12rem;
  line-height: 1.5;
  text-align: center;

  dt {
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.accent};
  }

  dd {
    margin: 0;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  ${media.md} {
    font-size: clamp(0.72rem, 3.55cqw, 1.05rem);
    line-height: 1.35;
    text-align: left;

    dt,
    dd {
      display: inline;
    }

    dt::after {
      content: ': ';
    }
  }
`

export const Wishlist = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  /* La frase ocupa una fila de cuadros y el botón la siguiente, de línea a línea */
  margin-top: calc(var(--cell) * -1);

  p {
    display: flex;
    align-items: center;
    height: var(--cell);
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: clamp(0.85rem, 4.8cqw, 1.15rem);
    font-weight: 700;
    text-align: center;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.accent};
  }
`

export const WishlistButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  box-sizing: border-box;
  width: calc(var(--cell) * 7);
  height: var(--cell);
  padding: 0 28px;
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 30px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.05rem, 2.2vw, 1.65rem);
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.primary};
  transition: background 0.2s ease, transform 0.2s ease;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
    transform: translateY(-3px);
  }

  ${media.md} {
    gap: 10px;
    padding: 0 10px;
    border-radius: 14px;
    font-size: clamp(0.8rem, 3.75cqw, 1.3rem);

    svg {
      width: 20px;
      height: 20px;
    }
  }
`
