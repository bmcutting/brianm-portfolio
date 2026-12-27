import type { TranslationConfig } from "../../i18n/translation"

export const articles: {
  title: TranslationConfig
  description: TranslationConfig
  url: string
}[] = [
  {
    title: {
      es: "Una interfaz de software para protocolos industriales",
      en: "A software interface for industrial protocols",
    },
    description: {
      es: "Cómo unificar Modbus TCP y MQTT bajo una misma interfaz en C#, y lo que no se puede traducir entre ellos.",
      en: "How to unify Modbus TCP and MQTT behind a single C# interface, and what can't be translated between them.",
    },
    url: "https://dev.to/bmcutting/una-interfaz-de-software-para-protocolos-industriales-15g9",
  },
]
