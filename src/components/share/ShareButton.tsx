import { FaWhatsapp } from "react-icons/fa"
import { useTranslation } from "../../hooks/useTranslation"

export const ShareButton = () => {
  const t = useTranslation({
    share: { es: "Compartir portfolio por WhatsApp", en: "Share portfolio on WhatsApp" },
    message: {
      es: "Mira el portfolio de Brian Michel, desarrollador fullstack 👉 https://brianmichel.dev/",
      en: "Check out the portfolio of Brian Michel, full-stack developer 👉 https://brianmichel.dev/en",
    },
  })

  return (
    <a
      href={`https://wa.me/?text=${encodeURIComponent(t.message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primaryInk dark:hover:text-primaryDark transition-colors"
    >
      <FaWhatsapp aria-hidden="true" className="text-lg" />
      {t.share}
    </a>
  )
}
