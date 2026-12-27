import { Outlet } from "react-router-dom"
import { Header } from "../header/Header"
import { useTranslation } from "../../hooks/useTranslation"
import { useActiveSection } from "../../hooks/useActiveSectionObserver"

export const Layout = () => {
  const t = useTranslation({
    skipToContent: { es: "Saltar al contenido", en: "Skip to content" },
  })
  useActiveSection()

  return (
    <div>
      <a
        href="#intro"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        {t.skipToContent}
      </a>
      <Header />
      <Outlet />
    </div>
  )
}
