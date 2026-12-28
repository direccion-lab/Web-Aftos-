import { useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import * as S from './PublicLayout.styled'

// Fondo de toda la web: cuadrícula y textura. Si la página tiene un bloque con
// data-grid-center, la cuadrícula se desplaza en vertical para que el centro de
// ese bloque caiga en mitad de una fila de cuadros.
export const GridBackground = () => {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)
  const { pathname } = useLocation()

  // biome-ignore lint/correctness/useExhaustiveDependencies: cada página puede tener otro bloque de referencia
  useLayoutEffect(() => {
    const layer = ref.current
    if (!layer) return
    const target = document.querySelector<HTMLElement>('[data-grid-center]')

    const align = () => {
      const pattern = layer.firstElementChild
      if (!pattern || !target) {
        setOffset(0)
        return
      }
      const cell = Number.parseFloat(getComputedStyle(pattern).backgroundSize)
      if (!cell) return
      const box = target.getBoundingClientRect()
      const center = box.top + box.height / 2 - layer.getBoundingClientRect().top
      setOffset(Math.round(((center + cell / 2) % cell) * 10) / 10)
    }

    align()
    const observer = new ResizeObserver(align)
    observer.observe(layer)
    if (target) observer.observe(target)
    return () => observer.disconnect()
  }, [pathname])

  return (
    <S.GridLayer ref={ref} aria-hidden="true">
      <S.GridPattern style={{ backgroundPositionY: `${offset - 1}px, 0px, 0px` }} />
    </S.GridLayer>
  )
}
