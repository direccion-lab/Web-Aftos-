import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Modal } from '@/components/Modal/Modal'
import { GridContent } from '@/components/Modal/Modal.styled'
import { COMPANY } from '@/constants/Company.constants'
import { TRANSLATION } from '@/i18n/translations/keys'
import { ROUTES } from '@/router/Routes.type'
import { CookieDetails } from './CookieDetails'
import * as S from './LegalModal.styled'

const DOCUMENTS = {
  notice: { titleKey: TRANSLATION.LEGAL.NOTICE_TITLE, bodyKey: TRANSLATION.LEGAL.NOTICE_BODY },
  privacy: { titleKey: TRANSLATION.LEGAL.PRIVACY_TITLE, bodyKey: TRANSLATION.LEGAL.PRIVACY_BODY },
  cookies: { titleKey: TRANSLATION.LEGAL.COOKIES_TITLE, bodyKey: TRANSLATION.LEGAL.COOKIES_BODY },
} as const

const FADE_MS = 300

interface LegalModalProps {
  kind: keyof typeof DOCUMENTS
}

// Aviso legal, Privacidad y Cookies: una ventana sobre la portada, cada una con su
// dirección propia. El texto está en los archivos de idiomas (legal.*).
// Una línea en blanco en el texto separa los párrafos; las líneas que empiezan por «## »
// son títulos y las que empiezan por «- », puntos de una lista.
export const LegalModal = ({ kind }: LegalModalProps) => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const document = DOCUMENTS[kind]

  // Se monta oculta y se muestra después, para que aparezca con la transición
  useEffect(() => {
    const frame = requestAnimationFrame(() => setOpen(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (!closing) return
    const timer = setTimeout(() => navigate(ROUTES.HOME, { replace: true }), FADE_MS)
    return () => clearTimeout(timer)
  }, [closing, navigate])

  const close = useCallback(() => {
    setOpen(false)
    setClosing(true)
  }, [])

  const blocks = t(document.bodyKey, COMPANY)
    .replace(/^(## .*)\n/gm, '$1\n\n')
    .split(/\n\s*\n/)
    .map((text) => text.trim())
    .filter(Boolean)

  return (
    <Modal isOpen={open} onClose={close} label={t(document.titleKey)}>
      <GridContent>
        <S.Sheet>
          <S.Title>{t(document.titleKey)}</S.Title>
          <S.Card>
            {blocks.map((text) => {
              if (text.startsWith('## ')) {
                return <S.Subheading key={text}>{text.slice(3)}</S.Subheading>
              }
              if (text.startsWith('- ')) {
                return (
                  <S.List key={text}>
                    {text.split('\n').map((item) => (
                      <li key={item}>{item.slice(2)}</li>
                    ))}
                  </S.List>
                )
              }
              return <S.Paragraph key={text}>{text}</S.Paragraph>
            })}
            {kind === 'cookies' && <CookieDetails />}
          </S.Card>
        </S.Sheet>
      </GridContent>
    </Modal>
  )
}
