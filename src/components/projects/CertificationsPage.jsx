import { useCallback, useState } from "react"
import { FiArrowUpRight } from "react-icons/fi"
import { certifications } from "./certifications"
import { useModal } from "../../hooks/useModal"

export const CertificationsPage = () => {
  const [zoomed, setZoomed] = useState(null)
  const closeZoom = useCallback(() => setZoomed(null), [])
  useModal(zoomed !== null, closeZoom)

  return (
    <section
      id="certifications"
      data-section="certifications"
      className="bg-white dark:bg-backgroundDark text-black dark:text-white px-6 py-20"
    >
      <h2 className="section-title text-center mb-12">Certificaciones</h2>

      <ul className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
        {certifications.map((certification) => (
          <li
            key={certification.id}
            className="grid grid-cols-[7.5rem_1fr] overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800"
          >
            <button
              type="button"
              onClick={() => setZoomed(certification)}
              aria-label={`Ampliar certificación ${certification.title}`}
              className="flex min-h-24 cursor-zoom-in items-center bg-white p-1.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primaryInk"
            >
              <img
                src={certification.img}
                alt=""
                loading="lazy"
                decoding="async"
                width="900"
                height="600"
                className="h-auto max-h-28 w-full object-contain transition-transform duration-300 hover:scale-105"
              />
            </button>
            <div className="self-center px-4 py-3.5 leading-snug">
              <h3 className="font-semibold">{certification.title}</h3>
              <p className="mt-1 mb-1.5 text-sm text-gray-600 dark:text-gray-300">
                {certification.issuer} · {certification.date}
              </p>
              <a
                href={certification.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primaryInk underline-offset-4 hover:underline dark:text-primaryDark"
              >
                Ver certificado
                <span className="sr-only"> de {certification.title}</span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>

      {zoomed && (
        /* El overlay cierra al pulsar fuera; el teclado se cubre con Escape y el botón Cerrar. */
        /* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Certificación ${zoomed.title}`}
          onClick={closeZoom}
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 cursor-pointer"
        >
          <div className="relative max-w-4xl w-full">
            <button
              onClick={closeZoom}
              aria-label="Cerrar"
              className="absolute -top-10 right-0 text-white text-3xl font-bold hover:text-gray-300"
            >
              ×
            </button>
            {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
            <img
              src={zoomed.img}
              alt={`Certificación ${zoomed.title} — ${zoomed.issuer}`}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-h-[85vh] object-contain rounded-xl shadow-2xl cursor-default"
            />
          </div>
        </div>
      )}
    </section>
  )
}
