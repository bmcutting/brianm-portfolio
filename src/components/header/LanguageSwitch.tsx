import { homePaths, language, type Language } from "../../i18n/language"
import { useTranslation } from "../../hooks/useTranslation"

const languages: { id: Language; label: string; name: string }[] = [
  { id: "es", label: "ES", name: "Español" },
  { id: "en", label: "EN", name: "English" },
]

// Son <a> normales y no <Link>: cada idioma tiene su propio HTML (título, descripción…).
export const LanguageSwitch = () => {
  const t = useTranslation({
    language: { es: "Idioma", en: "Language" },
  })

  return (
    <nav
      aria-label={t.language}
      className="flex items-center rounded-2xl bg-white p-1 text-sm font-semibold transition-colors duration-300 dark:bg-gray-800"
    >
      {languages.map(({ id, label, name }) => (
        <a
          key={id}
          href={homePaths[id]}
          lang={id}
          hrefLang={id}
          aria-label={`${label} – ${name}`}
          aria-current={language === id ? "page" : undefined}
          className="rounded-xl px-2.5 py-1.5 text-gray-600 transition-colors hover:text-gray-900 aria-[current=page]:bg-gray-200 aria-[current=page]:text-gray-900 dark:text-gray-300 dark:hover:text-white dark:aria-[current=page]:bg-gray-700 dark:aria-[current=page]:text-white"
        >
          {label}
        </a>
      ))}
    </nav>
  )
}
