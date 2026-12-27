import { FaWhatsapp } from "react-icons/fa"

const PORTFOLIO_URL = "https://brianmichel.dev/"
const shareText = encodeURIComponent(
  `Mira el portfolio de Brian Michel, desarrollador fullstack 👉 ${PORTFOLIO_URL}`
)
const whatsappShareUrl = `https://wa.me/?text=${shareText}`

export const ShareButton = () => {
  return (
    <a
      href={whatsappShareUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primaryInk dark:hover:text-primaryDark transition-colors"
    >
      <FaWhatsapp aria-hidden="true" className="text-lg" />
      Compartir portfolio por WhatsApp
    </a>
  )
}
