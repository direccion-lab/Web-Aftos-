import { media } from '@theme/breakpoints'
import { Link } from 'react-router-dom'
import styled, { keyframes } from 'styled-components'

// Colores de marca fijos: el aviso se ve igual en tema claro y oscuro
const YELLOW = '#FFD758'
const NAVY = '#1D3253'
const NAVY_HOVER = '#26405C'

const popIn = keyframes`
  from { opacity: 0; transform: translateY(24px) scale(0.96); }
  to { opacity: 1; transform: none; }
`

const wobble = keyframes`
  0%, 100% { transform: rotate(0deg); }
  30% { transform: rotate(-6deg); }
  60% { transform: rotate(4deg); }
`

export const Wrapper = styled.section`
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 1100;
  width: min(340px, calc(100vw - 32px));
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  pointer-events: none;
  animation: ${popIn} 0.45s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const Bubble = styled.div`
  position: relative;
  width: 100%;
  padding: 16px 18px 18px;
  background: ${YELLOW};
  color: ${NAVY};
  border-radius: 18px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
  pointer-events: auto;

  &::after {
    content: '';
    position: absolute;
    right: 46px;
    bottom: -30px;
    width: 36px;
    height: 32px;
    background: ${YELLOW};
    clip-path: polygon(0 0, 100% 0, 88% 100%);
  }
`

export const Title = styled.h2`
  margin: 0 0 4px;
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  font-style: italic;
  font-synthesis: style;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 0.2px;
`

export const Text = styled.p`
  margin: 0 0 14px;
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 0.95rem;
  line-height: 1.35;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

export const Button = styled.button`
  flex: 1 1 0;
  min-height: 44px;
  padding: 10px 14px;
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  color: #fff;
  background: ${NAVY};
  border: none;
  border-radius: 10px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: ${NAVY_HOVER};
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 3px solid ${NAVY};
    outline-offset: 2px;
  }
`

export const MoreLink = styled(Link)`
  color: inherit;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
  white-space: nowrap;

  &:hover {
    color: ${NAVY_HOVER};
  }

  &:focus-visible {
    outline: 2px solid ${NAVY};
    outline-offset: 2px;
    border-radius: 2px;
  }
`

export const Cookie = styled.img`
  display: block;
  width: 168px;
  height: auto;
  margin-top: 6px;
  margin-right: -6px;
  filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.4));
  transform-origin: 50% 60%;
  animation: ${wobble} 1.2s ease-in-out 0.5s 1;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  ${media.sm} {
    width: 112px;
  }
`
