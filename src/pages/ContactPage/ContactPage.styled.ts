import { fadeInUp } from '@theme/animations'
import { media } from '@theme/breakpoints'
import styled from 'styled-components'

export const Section = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  container-type: inline-size;
  padding-bottom: 24px;
`

// El título queda centrado en una fila de la cuadrícula y las tarjetas empiezan
// en la línea de abajo, o medio cuadro después si la fila es demasiado baja
export const Heading = styled.div`
  --cell: calc(100cqw / 15);
  display: grid;
  place-items: center;
  height: var(--cell);

  @media (max-width: 1600px) {
    padding-bottom: calc(var(--cell) / 2);
    box-sizing: content-box;
  }

  ${media.md} {
    --cell: calc(100cqw / 6);
  }
`

export const Grid = styled.div`
  width: calc(100% - 48px);
  max-width: 1410px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 8vw, 128px);
  align-items: stretch;

  ${media.lg} {
    grid-template-columns: 1fr;
    max-width: 680px;
  }

  ${media.md} {
    width: calc(100% - 32px);
  }
`

/* ---- Tarjeta azul con el texto de contacto ---- */

export const InfoCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 44px clamp(24px, 4.5vw, 68px);
  background: ${({ theme }) => theme.colors.primary};
  border: 4px solid ${({ theme }) => theme.colors.accent};
  border-radius: 36px;
  box-shadow: 0 0 24px rgba(251, 216, 86, 0.4);

  ${media.md} {
    padding: 28px 22px;
    border-radius: 26px;
  }
`

export const InfoText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: clamp(1.05rem, 1.2vw, 1.2rem);
  line-height: 1.35;
  color: ${({ theme }) => theme.colors.textPrimary};
`

export const InfoHighlight = styled(InfoText)`
  font-family: ${({ theme }) => theme.fonts.hand};
  color: ${({ theme }) => theme.colors.accent};
`

export const EmailLink = styled.a`
  color: inherit;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    text-decoration: underline;
  }
`

export const Socials = styled.div`
  display: flex;
  justify-content: space-around;
  gap: 16px;
  padding: 8px 0;
`

export const SocialLink = styled.a`
  display: inline-flex;
  color: ${({ theme }) => theme.colors.accent};
  transition: transform 0.2s ease, color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accentHover};
    transform: translateY(-3px);
  }

  ${media.md} {
    svg {
      width: 36px;
      height: 36px;
    }
  }
`

/* ---- Formulario en la tarjeta amarilla ---- */

export const FormCard = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 34px clamp(20px, 2.4vw, 34px) 22px;
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 36px;

  ${media.md} {
    padding: 26px 20px 22px;
    border-radius: 26px;
  }
`

export const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  ${media.sm} {
    grid-template-columns: 1fr;
    gap: 14px;
  }
`

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const Label = styled.label`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.05rem;
  font-weight: 700;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.primary};
`

const fieldStyles = `
  width: 100%;
  padding: 10px 14px;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  line-height: 1.4;
  outline: none;
  transition: box-shadow 0.2s ease;
`

export const Input = styled.input`
  ${fieldStyles}
  font-family: ${({ theme }) => theme.fonts.heading};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.textPrimary};

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  &:focus-visible {
    box-shadow: 0 0 0 3px rgba(29, 50, 83, 0.35);
  }

  &:disabled {
    opacity: 0.7;
  }
`

export const Select = styled.select`
  ${fieldStyles}
  font-family: ${({ theme }) => theme.fonts.heading};
  background: ${({ theme }) => theme.colors.primary}
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23FBD856' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")
    no-repeat right 14px center;
  color: ${({ theme }) => theme.colors.textPrimary};
  appearance: none;
  padding-right: 40px;
  cursor: pointer;

  &:invalid {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  option {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  &:focus-visible {
    box-shadow: 0 0 0 3px rgba(29, 50, 83, 0.35);
  }
`

export const Textarea = styled.textarea`
  ${fieldStyles}
  min-height: 130px;
  resize: vertical;
  font-family: ${({ theme }) => theme.fonts.heading};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.textPrimary};

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  &:focus-visible {
    box-shadow: 0 0 0 3px rgba(29, 50, 83, 0.35);
  }
`

export const SubmitButton = styled.button`
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 4px;
  padding: 7px 18px;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.accent};
  border: none;
  border-radius: 20px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.15rem;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.surface};
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`

/* ---- Aviso de envío ---- */

export const FeedbackToast = styled.div<{ $type: 'success' | 'error' }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.primary};
  border: 2px solid
    ${({ $type, theme }) => ($type === 'success' ? theme.colors.success : theme.colors.error)};
  animation: ${fadeInUp} 0.4s ease;
`

export const FeedbackIcon = styled.span<{ $type: 'success' | 'error' }>`
  display: flex;
  flex-shrink: 0;
  color: ${({ $type, theme }) => ($type === 'success' ? theme.colors.success : theme.colors.error)};
`

export const FeedbackText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1rem;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textPrimary};
`

export const Spinner = styled.span`
  display: inline-block;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`
