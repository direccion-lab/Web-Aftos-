import { media } from '@theme/breakpoints'
import styled from 'styled-components'
import { GridTitle } from '@/components/Modal/Modal.styled'

export const Sheet = styled.article`
  padding-top: var(--cell);
`

export const Title = styled(GridTitle).attrs({ as: 'h2' })`
  justify-content: center;

  ${media.md} {
    height: calc(var(--cell) * 2);
    font-size: clamp(1.1rem, 5.6vw, 1.6rem);
  }
`

export const Card = styled.div`
  padding: 36px clamp(22px, 4vw, 56px);
  background: ${({ theme }) => theme.colors.primary};
  border: 3px solid ${({ theme }) => theme.colors.accent};
  border-radius: 30px;

  ${media.md} {
    padding: 24px 20px;
    border-radius: 24px;
  }
`

export const Paragraph = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: pre-line;

  & + & {
    margin-top: 1em;
  }
`

export const List = styled.ul`
  margin: 0.8em 0 0;
  padding-left: 1.3em;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textPrimary};

  li::marker {
    color: ${({ theme }) => theme.colors.accent};
  }
`

export const Subheading = styled.h3`
  margin: 32px 0 14px;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: 1.4rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.accent};

  &:first-child {
    margin-top: 0;
  }
`

/* ---- Política de cookies ---- */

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
