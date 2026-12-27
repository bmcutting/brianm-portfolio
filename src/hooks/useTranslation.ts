import { translate, type TranslationConfig } from "../i18n/translation"

// El idioma no cambia sin recargar la página, así que no hace falta estado ni contexto.
export const useTranslation = <K extends string>(
  input: Record<K, TranslationConfig>
): Record<K, string> => {
  const result = {} as Record<K, string>
  for (const key in input) result[key] = translate(input[key])
  return result
}
