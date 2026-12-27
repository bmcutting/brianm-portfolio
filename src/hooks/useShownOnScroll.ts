import { useEffect, useRef, useState, type RefObject } from "react"

const VISIBLE_RATIO = 0.2

// Pasa a true cuando el elemento entra en pantalla y vuelve a false solo cuando
// queda entero por debajo de ella: la animación se repite al bajar, no al subir.
export const useShownOnScroll = <T extends Element>(): [
  ref: RefObject<T | null>,
  shown: boolean,
] => {
  const ref = useRef<T>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1)
        if (!entry) return
        if (entry.isIntersecting) {
          if (entry.intersectionRatio >= VISIBLE_RATIO) setShown(true)
        } else if (entry.boundingClientRect.top > 0) {
          setShown(false)
        } else {
          setShown(true)
        }
      },
      { threshold: [0, VISIBLE_RATIO] }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return [ref, shown]
}
