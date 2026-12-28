import { type RefObject, useLayoutEffect } from 'react'

// Ajusta el alto de los bloques marcados con data-snap a la cuadrícula del fondo,
// para que el bloque siguiente empiece siempre sobre una línea.
// data-snap="0": número entero de cuadros. data-snap="0.5": entero y medio
// (el medio cuadro que falta es la separación con la tarjeta de abajo).
export const useGridSnap = (ref: RefObject<HTMLElement | null>, language: string) => {
  // biome-ignore lint/correctness/useExhaustiveDependencies: al cambiar de idioma cambia el alto de los textos
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    let active = true

    const snap = () => {
      if (!active) return
      const unit = root.querySelector('[data-cell]')
      const cell = unit ? Number.parseFloat(getComputedStyle(unit).height) : 0
      if (!cell) return
      const blocks = [...root.querySelectorAll<HTMLElement>('[data-snap]')]
      for (const block of blocks) block.style.minHeight = ''
      const heights = blocks.map((block) => block.offsetHeight)
      blocks.forEach((block, i) => {
        const extra = Number(block.dataset.snap)
        const cells = Math.ceil(heights[i] / cell - extra - 0.02) + extra
        block.style.minHeight = `${cells * cell}px`
      })
    }

    snap()
    document.fonts?.ready.then(snap)
    const observer = new ResizeObserver(snap)
    observer.observe(root)
    return () => {
      active = false
      observer.disconnect()
    }
  }, [ref, language])
}
