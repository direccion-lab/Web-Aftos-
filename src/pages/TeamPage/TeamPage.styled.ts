import { media } from '@theme/breakpoints'
import styled from 'styled-components'

export const Section = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 44px;
  padding: 48px 16px 64px;

  ${media.md} {
    gap: 28px;
    padding: 32px 0 48px;
  }
`
