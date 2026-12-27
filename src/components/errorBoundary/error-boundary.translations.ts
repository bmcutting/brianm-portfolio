import type { TranslationInput } from "../../i18n/translation"

export const ERROR_BOUNDARY_TRANSLATIONS = {
  title: { es: "Algo ha salido mal", en: "Something went wrong" },
  description: {
    es: "Se ha producido un error inesperado al mostrar esta página. Puedes recargarla o escribirme si el problema persiste.",
    en: "An unexpected error occurred while displaying this page. You can reload it, or email me if the problem persists.",
  },
  contact: { es: "Contactar", en: "Contact me" },
  backHome: { es: "Volver al inicio", en: "Back to home" },
} satisfies TranslationInput
