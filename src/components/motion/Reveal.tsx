import type { ReactNode } from "react"
import { useShownOnScroll } from "../../hooks/useShownOnScroll"

interface RevealProps {
  as?: "div" | "h2" | "h3"
  className?: string
  children: ReactNode
}

// Aparece con un fundido al entrar en pantalla. Por defecto sube; la dirección
// se cambia con las variables --from-x y --from-y.
export const Reveal = ({ as: Tag = "div", className = "", children }: RevealProps) => {
  // La intersección hace que la ref valga para cualquiera de las etiquetas de `as`.
  const [ref, shown] = useShownOnScroll<HTMLDivElement & HTMLHeadingElement>()

  return (
    <Tag ref={ref} data-shown={shown} className={`reveal ${className}`}>
      {children}
    </Tag>
  )
}
