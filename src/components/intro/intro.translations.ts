import type { TranslationInput } from "../../i18n/translation"

export const INTRO_TRANSLATIONS = {
  greeting: { es: "Hola, mi nombre es", en: "Hi, I'm" },
  role: { es: "Desarrollador Fullstack", en: "Full-Stack Developer" },
  downloadCv: { es: "Descargar CV", en: "Download CV" },
  cvUrl: {
    es: "/cv/Brian-Michel-Morales-CV-ES.pdf",
    en: "/cv/Brian-Michel-Morales-CV-EN.pdf",
  },
} satisfies TranslationInput
