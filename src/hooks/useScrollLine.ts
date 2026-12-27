import { useEffect, useRef, type RefObject } from "react"

// Altura de la pantalla, de 0 a 1, hasta la que llega la línea.
const LINE_POSITION = 0.62

// Rellena la línea de una cronología según el scroll: guarda en --line-progress
// cuánto ha avanzado (0 a 1) y marca con data-reached los <li> por los que ya pasó.
// Escribe en el DOM directamente para no renderizar en cada evento de scroll.
export const useScrollLine = <T extends HTMLElement>(): RefObject<T | null> => {
  const ref = useRef<T>(null)

  useEffect(() => {
    const list = ref.current
    if (!list) return
    let frame = 0

    const update = () => {
      frame = 0
      const lineEnd = window.innerHeight * LINE_POSITION
      const { top, height } = list.getBoundingClientRect()
      const tops = Array.from(list.children, (item) => item.getBoundingClientRect().top)

      const progress = Math.min(Math.max((lineEnd - top) / height, 0), 1)
      list.style.setProperty("--line-progress", String(progress))
      Array.from(list.children).forEach((item, index) => {
        item.toggleAttribute("data-reached", tops[index] < lineEnd)
      })
    }

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", requestUpdate, { passive: true })
    // Cubre también los cambios de tamaño de la ventana y de las secciones de arriba.
    const observer = new ResizeObserver(requestUpdate)
    observer.observe(document.body)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", requestUpdate)
      observer.disconnect()
    }
  }, [])

  return ref
}
