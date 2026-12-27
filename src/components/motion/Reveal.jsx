import { useShownOnScroll } from "../../hooks/useShownOnScroll"

// Aparece con un fundido al entrar en pantalla. Por defecto sube; la dirección
// se cambia con las variables --from-x y --from-y.
export const Reveal = ({ as: Tag = "div", className = "", children }) => {
  const [ref, shown] = useShownOnScroll()

  return (
    <Tag ref={ref} data-shown={shown} className={`reveal ${className}`}>
      {children}
    </Tag>
  )
}
