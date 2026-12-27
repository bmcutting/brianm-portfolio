export type Language = "es" | "en"

// El idioma lo decide la URL: /en es la versión en inglés y el resto, español.
// Cambiar de idioma recarga la página (cada una tiene su propio HTML), así que
// basta con leerlo una vez.
export const language: Language = /^\/en(\/|$)/.test(window.location.pathname)
  ? "en"
  : "es"

export const homePaths: Record<Language, string> = { es: "/", en: "/en" }
export const homePath = homePaths[language]
