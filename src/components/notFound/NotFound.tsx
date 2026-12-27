import { homePath } from "../../i18n/language"
import { useTranslation } from "../../hooks/useTranslation"
import { NOT_FOUND_TRANSLATIONS } from "./not-found.translations"

// Se usa como página independiente (404.html) y como ruta "*" de la app, así que
// el enlace es un <a> normal y no un <Link> del router.
export const NotFound = () => {
  const t = useTranslation(NOT_FOUND_TRANSLATIONS)

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <p className="text-6xl font-bold text-blue-600 dark:text-blue-400">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight">
        {t.title}
      </h1>
      <p className="mt-2 max-w-md text-gray-600 dark:text-gray-400">{t.description}</p>
      <a
        href={homePath}
        className="mt-8 inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
      >
        {t.backHome}
      </a>
    </main>
  )
}
