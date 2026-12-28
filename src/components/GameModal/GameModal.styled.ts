import { fadeInUp } from '@theme/animations'
import { media } from '@theme/breakpoints'
import styled from 'styled-components'

export const Overlay = styled.div<{ $visible: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(13, 24, 42, 0.82);
  backdrop-filter: blur(8px);
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  visibility: ${({ $visible }) => ($visible ? 'visible' : 'hidden')};
  transition: opacity 0.3s ease, visibility 0.3s;

  ${media.sm} {
    padding: 12px;
  }
`

// El marco no se desplaza: solo se mueve lo que hay dentro (Scroll)
export const Modal = styled.div<{ $visible: boolean }>`
  position: relative;
  display: flex;
  width: 100%;
  max-width: 940px;
  max-height: 88vh;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.primary};
  border: 4px solid ${({ theme }) => theme.colors.accent};
  border-radius: 36px;
  box-shadow: 0 0 24px rgba(251, 216, 86, 0.4);
  animation: ${({ $visible }) => ($visible ? fadeInUp : 'none')} 0.4s ease;

  ${media.sm} {
    max-height: 92vh;
    border-radius: 26px;
  }
`

export const Scroll = styled.div`
  width: 100%;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.colors.accent} transparent;
`

export const Cover = styled.img`
  display: block;
  width: 100%;
  height: clamp(170px, 38vh, 380px);
  object-fit: cover;
  object-position: center 15%;
  border-bottom: 4px solid ${({ theme }) => theme.colors.accent};

  ${media.md} {
    height: auto;
  }
`

export const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 20px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
    transform: scale(1.08);
  }

  ${media.sm} {
    top: 12px;
    right: 12px;
  }
`

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding: 36px clamp(20px, 5vw, 60px) 44px;

  ${media.sm} {
    gap: 32px;
    padding: 28px 20px 32px;
  }
`

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 14px;
`

export const SectionTitle = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.25rem, 2.2vw, 1.6rem);
  font-weight: 800;
  line-height: 1.15;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
`

export const Text = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: clamp(1.05rem, 1.2vw, 1.15rem);
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.textPrimary};
`

export const HighlightText = styled(Text)`
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: clamp(1.15rem, 1.6vw, 1.35rem);
  line-height: 1.45;
`

export const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  ${media.md} {
    grid-template-columns: 1fr;
  }
`

export const FeatureCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 24px;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 24px;

  svg {
    color: ${({ theme }) => theme.colors.accent};
  }
`

export const FeatureTitle = styled.h4`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.hand};
  font-size: 1.3rem;
  font-weight: 400;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.textPrimary};
`

export const FeatureDesc = styled(Text)`
  font-size: 1.05rem;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.textSecondary};
`

// Tarjeta amarilla con idiomas, plataformas y descarga
export const InfoCard = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px 48px;
  padding: 24px 32px;
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 28px;

  ${media.sm} {
    padding: 22px 20px;
  }
`

export const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: ${({ theme }) => theme.colors.primary};
`

export const InfoLabel = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.95rem;
  font-weight: 800;
  text-transform: uppercase;
`

export const InfoValue = styled.span`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.1rem;
`

export const DownloadButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-left: auto;
  padding: 14px 30px;
  border: none;
  border-radius: 18px;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.accent};
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.05rem;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceHover};
    transform: translateY(-2px);
  }

  ${media.sm} {
    width: 100%;
    margin-left: 0;
  }
`
