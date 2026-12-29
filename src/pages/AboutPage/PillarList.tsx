import { Fragment, type ReactNode, useEffect, useId, useRef, useState } from 'react'
import * as S from './PillarList.styled'

export interface PillarItem {
  id: string
  label: string
  accent?: boolean
  /** Párrafos; los que llevan título lo muestran encima, en amarillo */
  content: { title?: string; text: string }[]
}

// Al pulsar la palabra, el texto se despliega debajo; al pulsarla otra vez, se recoge
const Pillar = ({ label, accent = false, content }: PillarItem) => {
  const [open, setOpen] = useState(false)
  const [presses, setPresses] = useState(0)
  const panelId = useId()

  return (
    <>
      <S.Word
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen(!open)
          setPresses(presses + 1)
        }}
      >
        {/* La clave nueva repite la animación en cada pulsación */}
        <S.WordText key={presses} $accent={accent} $pressed={presses > 0}>
          {label}
        </S.WordText>
      </S.Word>
      <SnappedPanel id={panelId} open={open}>
        {content.map(({ title, text }) => (
          <Fragment key={text}>
            {title && <S.Title>{title}</S.Title>}
            <S.Text>{text}</S.Text>
          </Fragment>
        ))}
      </SnappedPanel>
    </>
  )
}

interface SnappedPanelProps {
  id: string
  open: boolean
  children: ReactNode
}

// Mide el texto y redondea su alto a filas de cuadros
const SnappedPanel = ({ id, open, children }: SnappedPanelProps) => {
  const bodyRef = useRef<HTMLDivElement>(null)
  const [rows, setRows] = useState(0)

  useEffect(() => {
    const body = bodyRef.current
    if (!body) return
    const measure = () => {
      const word = body.parentElement?.previousElementSibling
      const cell = word?.getBoundingClientRect().height
      if (cell) setRows(Math.ceil(body.offsetHeight / cell - 0.05))
    }
    const observer = new ResizeObserver(measure)
    observer.observe(body)
    return () => observer.disconnect()
  }, [])

  return (
    <S.Panel id={id} $open={open} $rows={rows}>
      <S.PanelBody ref={bodyRef}>{children}</S.PanelBody>
    </S.Panel>
  )
}

export const PillarList = ({ items }: { items: PillarItem[] }) => (
  <S.List>
    {items.map((item) => (
      <Pillar key={item.id} {...item} />
    ))}
  </S.List>
)
