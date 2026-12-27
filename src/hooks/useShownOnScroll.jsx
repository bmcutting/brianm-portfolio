import { useEffect, useRef, useState } from "react"

const VISIBLE_RATIO = 0.2

// Pasa a true cuando el elemento entra en pantalla y vuelve a false solo cuando
// queda entero por debajo de ella: la animación se repite al bajar, no al subir.
export const useShownOnScroll = () => {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1)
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
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return [ref, shown]
}
