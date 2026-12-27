import type { TranslationInput } from "../../i18n/translation"

export const CONTACT_FORM_TRANSLATIONS = {
  title: { es: "Envíame un mensaje", en: "Send me a message" },
  description: { es: "Te respondo por email.", en: "I'll reply by email." },
  honeypot: { es: "No rellenar", en: "Leave blank" },
  name: { es: "Nombre", en: "Name" },
  email: { es: "Email", en: "Email" },
  message: { es: "Mensaje", en: "Message" },
  placeholder: {
    es: "Cuéntame sobre el puesto o el proyecto",
    en: "Tell me about the role or project",
  },
  submit: { es: "Enviar mensaje", en: "Send message" },
  sending: { es: "Enviando…", en: "Sending…" },
  sent: { es: "Mensaje enviado. Te responderé a", en: "Message sent. I'll reply to" },
} satisfies TranslationInput

export const CONTACT_FORM_ERRORS = {
  nameRequired: { es: "Escribe tu nombre.", en: "Enter your name." },
  nameTooShort: { es: "El nombre es demasiado corto.", en: "That name is too short." },
  emailRequired: {
    es: "Escribe tu email para poder responderte.",
    en: "Enter your email so I can reply.",
  },
  emailInvalid: {
    es: "Revisa el email: parece incompleto.",
    en: "Check your email: it looks incomplete.",
  },
  messageRequired: { es: "Escribe tu mensaje.", en: "Enter your message." },
  messageTooShort: {
    es: "Cuéntame un poco más (mín. 10 caracteres).",
    en: "Tell me a bit more (at least 10 characters).",
  },
  notConfigured: {
    es: "El formulario no está configurado. Escríbeme a",
    en: "The form isn't set up. Email me at",
  },
  failed: {
    es: "No se pudo enviar el mensaje. Escríbeme directamente a",
    en: "Your message couldn't be sent. Email me directly at",
  },
} satisfies TranslationInput
