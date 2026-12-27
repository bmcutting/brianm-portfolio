import type { TranslationInput } from "../../i18n/translation"

export const INTRO_TRANSLATIONS = {
  greeting: { es: "Hola, mi nombre es", en: "Hi, I'm" },
  role: { es: "Desarrollador Fullstack", en: "Full-Stack Developer" },
  summary: {
    es: "Desarrollo un ERP en producción que usan entre 10 y 20 concesionarios. Antes conecté equipos industriales con software de fabricación en .NET.",
    en: "I build an ERP used in production by 10–20 car dealerships. Before that, I connected industrial equipment to manufacturing software in .NET.",
  },
  downloadCv: { es: "Descargar CV", en: "Download CV (Spanish)" },
} satisfies TranslationInput
