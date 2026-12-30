import { X } from 'lucide-react'
import { type ReactNode, type Ref, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { TRANSLATION } from '@/i18n/translations/keys'
import * as S from './Modal.styled'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  label: string
  scrollRef?: Ref<HTMLDivElement>
  children: ReactNode
}

// Ventana con marco amarillo sobre la página: ficha del juego y textos legales
export const Modal = ({ isOpen, onClose, label, scrollRef, children }: ModalProps) => {
  const { t } = useTranslation()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // La página de detrás no se mueve. El relleno ocupa el sitio de la barra de
  // desplazamiento para que tampoco cambie de ancho.
  useEffect(() => {
    if (!isOpen) return
    const opener = document.activeElement
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbar}px`
    closeRef.current?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [isOpen])

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <S.Overlay $visible={isOpen} onClick={handleOverlayClick}>
      <S.Frame $visible={isOpen} role="dialog" aria-modal="true" aria-label={label}>
        <S.CloseButton
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t(TRANSLATION.GAME_MODAL.CLOSE)}
        >
          <X size={40} strokeWidth={3.6} />
        </S.CloseButton>
        <S.Scroll ref={scrollRef}>
          <S.Content>{children}</S.Content>
        </S.Scroll>
      </S.Frame>
    </S.Overlay>
  )
}
