import { language } from "./language"

// Cada texto lleva sus dos idiomas juntos: { es: "Contacto", en: "Contact" }.
export type TranslationConfig = { es: string; en: string }
export type TranslationInput = Record<string, TranslationConfig>

// Para datos donde algunos textos, como los nombres propios, no se traducen.
export type Translatable = string | TranslationConfig

export const translate = (text: Translatable): string =>
  typeof text === "string" ? text : text[language]
