import { media } from '@theme/breakpoints'
import styled from 'styled-components'

export const Section = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  container-type: inline-size;
  padding: 0 0 64px;

  ${media.md} {
    padding: 0 0 48px;
  }
`

// El título empieza en una línea del fondo y las tarjetas en la siguiente (los
// 8px son el margen superior del carrusel)
export const Heading = styled.div`
  min-height: calc(100cqw / 15 - 8px);
  padding-bottom: 20px;

  ${media.xxl} {
    min-height: 0;
    padding-bottom: 40px;
  }

  ${media.md} {
    padding-bottom: 28px;
  }
`
