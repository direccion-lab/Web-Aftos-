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

/* ---- Política de cookies ---- */

export const Subheading = styled.h2`
  margin: 32px 0 14px;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: 1.4rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.accent};
`

export const TableWrapper = styled.div`
  overflow-x: auto;
`

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  th,
  td {
    padding: 10px 12px;
    text-align: left;
    vertical-align: top;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }

  th {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.accent};
  }

  code {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.textPrimary};
    word-break: break-all;
  }
`

export const Choice = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 28px;
  padding: 18px 20px;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 18px;
`

export const ChoiceText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`

export const ChoiceButton = styled.button`
  padding: 9px 20px;
  background: ${({ theme }) => theme.colors.accent};
  border: none;
  border-radius: 14px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.95rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.textPrimary};
    outline-offset: 2px;
  }
`
