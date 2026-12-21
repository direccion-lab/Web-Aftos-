import { media } from '@theme/breakpoints'
import styled from 'styled-components'

export const Page = styled.main`
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 36px;
  padding: 150px 24px 80px;

  ${media.md} {
    padding: 120px 16px 56px;
    gap: 28px;
  }
`

export const Card = styled.div`
  width: 100%;
  max-width: 860px;
  padding: 36px clamp(22px, 4vw, 56px);
  background: ${({ theme }) => theme.colors.primary};
  border: 4px solid ${({ theme }) => theme.colors.accent};
  border-radius: 32px;
`

export const Paragraph = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;

  & + & {
    margin-top: 1em;
  }
`

export const BackButton = styled.button`
  padding: 8px 26px;
  background: ${({ theme }) => theme.colors.primary};
  border: 3px solid ${({ theme }) => theme.colors.accent};
  border-radius: 20px;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surface};
  }
`
