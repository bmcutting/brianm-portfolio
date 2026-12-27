import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { NotFound } from "./components/notFound/NotFound"
import { language } from "./i18n/language"
import { translate } from "./i18n/translation"
import { NOT_FOUND_TRANSLATIONS } from "./components/notFound/not-found.translations"

// 404.html es el mismo archivo para los dos idiomas, así que se ajusta aquí.
document.documentElement.lang = language
document.title = translate(NOT_FOUND_TRANSLATIONS.documentTitle)

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <NotFound />
  </StrictMode>
)
