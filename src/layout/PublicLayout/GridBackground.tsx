import { useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import * as S from './PublicLayout.styled'

// Fondo de toda la web: cuadrícula y textura. Si la página tiene un bloque con
// data-grid-block, la cuadrícula se desplaza en vertical para que ese bloque
// empiece en una línea, y su alto se ajusta a cuadros enteros para que acabe en
// otra. --row-shift baja medio cuadro lo que deba quedar en mitad de una fila
// cuando el número de filas es par.
// Los bloques con data-grid-start bajan lo justo para empezar en la línea siguiente
// (o suben, si la anterior está a menos de un 15 % de cuadro).
export const GridBackground = () => {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)
  const { pathname } = useLocation()

  // biome-ignore lint/correctness/useExhaustiveDependencies: cada página puede tener otro bloque de referencia
  useLayoutEffect(() => {
    const layer = ref.current
    if (!layer) return
    const target = document.querySelector<HTMLElement>('[data-grid-block]')

    const align = () => {
      const pattern = layer.firstElementChild
      if (!pattern || !target) {
        setOffset(0)
        return
      }
      const cell = Number.parseFloat(getComputedStyle(pattern).backgroundSize)
      if (!cell) return
      target.style.minHeight = ''
      const rows = Math.ceil(target.offsetHeight / cell - 0.02)
      target.style.minHeight = `${rows * cell}px`
      target.style.setProperty('--row-shift', rows % 2 ? '0px' : `${cell / 2}px`)
      const topOf = (el: HTMLElement) =>
        el.getBoundingClientRect().top - layer.getBoundingClientRect().top
      const start = topOf(target) % cell
      setOffset(Math.round(start * 10) / 10)

      for (const block of document.querySelectorAll<HTMLElement>('[data-grid-start]')) {
        block.style.marginTop = ''
        const row = (topOf(block) - start) / cell
        block.style.marginTop = `${(Math.ceil(row - 0.15) - row) * cell}px`
      }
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
