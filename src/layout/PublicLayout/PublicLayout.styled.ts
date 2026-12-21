import styled from 'styled-components'

// Fondo azul con la cuadrícula amarilla de la plantilla
export const SectionBackground = styled.div`
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.colors.primary};
  background-image:
    linear-gradient(${({ theme }) => theme.colors.grid} 2px, transparent 2px),
    linear-gradient(90deg, ${({ theme }) => theme.colors.grid} 2px, transparent 2px);
  background-size: 128px 128px;
  background-position: -2px -2px;

  @media (max-width: 768px) {
    background-size: 72px 72px;
  }
`
