import { useEffect, useRef, type ReactNode } from "react"
import { FiArrowUpRight, FiX } from "react-icons/fi"
import { useTranslation } from "../../hooks/useTranslation"
import { translate } from "../../i18n/translation"
import { PROJECTS_TRANSLATIONS } from "./projects.translations"
import type { Project } from "./projects"

const ModalLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1 font-semibold text-primaryInk dark:text-primaryDark hover:underline underline-offset-4"
  >
    {children}
    <FiArrowUpRight aria-hidden="true" />
  </a>
)

interface ViewMoreProps {
  selectedProject: Project
  onClose: () => void
}

export const ViewMore = ({ selectedProject, onClose }: ViewMoreProps) => {
  const t = useTranslation(PROJECTS_TRANSLATIONS)
  const { title, subtitle, details, github, article, deploy } = selectedProject
  const closeRef = useRef<HTMLButtonElement>(null)

  // Al abrir, el foco entra en la ventana; al cerrar, vuelve al botón que la abrió.
  useEffect(() => {
    const opener = document.activeElement
    closeRef.current?.focus()
    return () => {
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [])

  return (
    /* El fondo cierra al pulsar fuera; el teclado se cubre con Escape y el botón Cerrar. */
    /* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        className="flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white text-gray-900 shadow-xl dark:bg-backgroundDark dark:text-gray-100 dark:ring-1 dark:ring-white/15"
      >
        <header className="flex items-start justify-between gap-6 border-b border-gray-200 px-6 py-5 dark:border-white/10 sm:px-8 sm:py-6">
          <div>
            <h2
              id="project-dialog-title"
              className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              {translate(title)}
            </h2>
            <p className="mt-1 font-semibold text-primaryInk dark:text-primaryDark">
              {translate(subtitle)}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="-mr-2 shrink-0 cursor-pointer rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-primaryInk dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:outline-primaryDark"
          >
            <FiX aria-hidden="true" className="text-2xl" />
          </button>
        </header>

        <dl className="grid gap-6 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8 sm:py-8">
          {details.map(({ label, text, items }) => (
            <div
              key={translate(label)}
              className="grid gap-1.5 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
            >
              <dt className="font-display text-lg font-semibold leading-7">
                {translate(label)}
              </dt>
              <dd className="leading-7 text-gray-700 dark:text-gray-300">
                {text && translate(text)}
                {items && (
                  <ul className="list-disc space-y-1 pl-5 marker:text-primary dark:marker:text-primaryDark">
                    {items.map((item) => (
                      <li key={translate(item)}>{translate(item)}</li>
                    ))}
                  </ul>
                )}
              </dd>
            </div>
          ))}
        </dl>

        {(github || article || deploy) && (
          <footer className="flex flex-wrap gap-x-6 gap-y-2 border-t border-gray-200 px-6 py-4 dark:border-white/10 sm:px-8">
            {github && <ModalLink href={github}>{t.viewCode}</ModalLink>}
            {article && <ModalLink href={article}>{t.readArticle}</ModalLink>}
            {deploy && <ModalLink href={deploy}>{t.visitWeb}</ModalLink>}
          </footer>
        )}
      </div>
    </div>
  )
}
