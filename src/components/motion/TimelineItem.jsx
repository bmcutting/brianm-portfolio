import { useShownOnScroll } from "../../hooks/useShownOnScroll"

// Punto de una cronología: al entrar en pantalla dibuja su tramo de línea.
// --indent es la distancia entre la línea y el texto.
export const TimelineItem = ({ className = "", children }) => {
  const [ref, shown] = useShownOnScroll()

  return (
    <li ref={ref} data-shown={shown} className={`timeline-item ${className}`}>
      <span
        aria-hidden="true"
        className="timeline-dot size-5 rounded-full border-5 border-white bg-primary dark:border-backgroundDark dark:bg-primaryDark"
      />
      <div className="timeline-content">{children}</div>
    </li>
  )
}
