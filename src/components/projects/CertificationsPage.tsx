import { useCallback, useState } from "react"
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi"
import { certifications, featuredCount, type Certification } from "./certifications"
import { useModal } from "../../hooks/useModal"
import { useShownOnScroll } from "../../hooks/useShownOnScroll"
import { useTranslation } from "../../hooks/useTranslation"
import { CERTIFICATIONS_TRANSLATIONS } from "./certifications.translations"
import { Reveal } from "../motion/Reveal"

const gridStyles = "mx-auto grid max-w-6xl gap-4 md:grid-cols-3 lg:gap-6"

interface CertificationCardProps {
  certification: Certification
  onZoom: (certification: Certification) => void
  index: number
}

const CertificationCard = ({ certification, onZoom, index }: CertificationCardProps) => {
  const t = useTranslation(CERTIFICATIONS_TRANSLATIONS)

  return (
    <li
      style={{ "--i": index }}
      className="grid grid-cols-[7.5rem_1fr] overflow-hidden rounded-2xl border md:block border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800"
    >
      <button
        type="button"
        onClick={() => onZoom(certification)}
        aria-label={`${t.zoom} ${certification.title}`}
        className="flex min-h-24 w-full cursor-zoom-in items-center border-gray-200 bg-white p-1.5 md:block md:aspect-3/2 md:border-b md:p-3 dark:border-gray-700 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primaryInk"
      >
        <img
          src={certification.img}
          alt=""
          loading="lazy"
          decoding="async"
          width="900"
          height="600"
          className="h-auto w-full object-contain md:h-full transition-transform duration-300 hover:scale-[1.02]"
        />
      </button>
      <div className="self-center px-4 py-3.5 md:px-5 md:pt-4.5 md:pb-5">
        <h3 className="font-display text-base leading-tight lg:text-lg font-semibold tracking-tight">
          {certification.title}
        </h3>
        <p className="mt-1 mb-1.5 text-sm text-gray-600 md:mb-2.5 lg:text-base dark:text-gray-300">
          {certification.issuer} · {certification.date}
        </p>
        <a
          href={certification.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-primaryInk underline-offset-4 hover:underline dark:text-primaryDark"
        >
          {t.view}
          <span className="sr-only">
            {" "}
            {t.of} {certification.title}
          </span>
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </li>
  )
}

export const CertificationsPage = () => {
  const t = useTranslation(CERTIFICATIONS_TRANSLATIONS)
  const [zoomed, setZoomed] = useState<Certification | null>(null)
  const [featuredRef, featuredShown] = useShownOnScroll<HTMLUListElement>()
  const [showAll, setShowAll] = useState(false)
  const closeZoom = useCallback(() => setZoomed(null), [])
  useModal(zoomed !== null, closeZoom)

  return (
    <section
      id="certifications"
      data-section="certifications"
      className="bg-white dark:bg-backgroundDark text-black dark:text-white px-6 py-20"
    >
      <Reveal as="h2" className="section-title text-center mb-12">
        {t.title}
      </Reveal>

      <ul
        ref={featuredRef}
        data-shown={featuredShown}
        className={`cascade ${gridStyles}`}
      >
        {certifications.slice(0, featuredCount).map((certification, index) => (
          <CertificationCard
            key={certification.id}
            certification={certification}
            onZoom={setZoomed}
            index={index}
          />
        ))}
      </ul>

      <div id="more-certifications" className="expandable" data-shown={showAll}>
        <div>
          <ul className={`cascade pt-4 lg:pt-6 ${gridStyles}`} data-shown={showAll}>
            {certifications.slice(featuredCount).map((certification, index) => (
              <CertificationCard
                key={certification.id}
                certification={certification}
                onZoom={setZoomed}
                index={index}
              />
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={() => setShowAll((current) => !current)}
          aria-expanded={showAll}
          aria-controls="more-certifications"
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 font-semibold transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryInk dark:border-gray-600 dark:hover:bg-gray-800 dark:focus-visible:outline-primaryDark"
        >
          {showAll ? t.showLess : `${t.showAll} (${certifications.length})`}
          <FiChevronDown
            aria-hidden="true"
            className={`transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {zoomed && (
        /* El overlay cierra al pulsar fuera; el teclado se cubre con Escape y el botón Cerrar. */
        /* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${t.name} ${zoomed.title}`}
          onClick={closeZoom}
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 cursor-pointer"
        >
          <div className="relative max-w-4xl w-full">
            <button
              onClick={closeZoom}
              aria-label={t.close}
              className="absolute -top-10 right-0 text-white text-3xl font-bold hover:text-gray-300"
            >
              ×
            </button>
            {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
            <img
              src={zoomed.img}
              alt={`${t.name} ${zoomed.title} — ${zoomed.issuer}`}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-h-[85vh] object-contain rounded-xl shadow-2xl cursor-default"
            />
          </div>
        </div>
      )}
    </section>
  )
}
