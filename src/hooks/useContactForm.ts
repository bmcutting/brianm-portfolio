import {
  useState,
  useRef,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
} from "react"
import emailjs from "@emailjs/browser"
import { CONTACT_FORM_ERRORS } from "../components/contact/contact-form.translations"
import { translate } from "../i18n/translation"

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export const CONTACT_EMAIL = "bmoralescutting@gmail.com"
export const MESSAGE_MAX_LENGTH = 2000

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const EMPTY_FORM = {
  user_name: "",
  user_email: "",
  message: "",
}

export type FieldName = keyof typeof EMPTY_FORM
type FieldElement = HTMLInputElement | HTMLTextAreaElement
type FormErrors = Partial<Record<FieldName, string>>
type FormStatus = "idle" | "sending" | "sent" | "error"

// "website" es el campo trampa contra bots; no forma parte de los datos.
interface ContactFormElement extends HTMLFormElement {
  readonly elements: HTMLFormControlsCollection &
    Partial<Record<FieldName | "website", FieldElement>>
}

const FIELD_NAMES = Object.keys(EMPTY_FORM) as FieldName[]

// Devuelve el error del campo o "" si es válido.
const validateField = (name: FieldName, rawValue: string): string => {
  const value = rawValue.trim()
  switch (name) {
    case "user_name":
      if (!value) return translate(CONTACT_FORM_ERRORS.nameRequired)
      if (value.length < 2) return translate(CONTACT_FORM_ERRORS.nameTooShort)
      return ""
    case "user_email":
      if (!value) return translate(CONTACT_FORM_ERRORS.emailRequired)
      if (!EMAIL_PATTERN.test(value)) return translate(CONTACT_FORM_ERRORS.emailInvalid)
      return ""
    case "message":
      if (!value) return translate(CONTACT_FORM_ERRORS.messageRequired)
      if (value.length < 10) return translate(CONTACT_FORM_ERRORS.messageTooShort)
      return ""
    default:
      return ""
  }
}

export const useContactForm = () => {
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>("idle")
  const [submitError, setSubmitError] = useState("")
  const [sentTo, setSentTo] = useState("")
  const formRef = useRef<ContactFormElement>(null)

  const handleChange = (e: ChangeEvent<FieldElement>) => {
    const { value } = e.target
    const name = e.target.name as FieldName
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Un campo marcado con error se revalida mientras se corrige.
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }
    if (status === "sent" || status === "error") setStatus("idle")
  }

  // Al salir de un campo solo se valida si tiene texto; los vacíos se marcan al enviar.
  const handleBlur = (e: FocusEvent<FieldElement>) => {
    const { value } = e.target
    const name = e.target.name as FieldName
    if (value.trim()) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = formRef.current

    if (form?.elements.website?.value) {
      setSentTo(formData.user_email.trim())
      setStatus("sent")
      setFormData(EMPTY_FORM)
      return
    }

    const nextErrors: FormErrors = Object.fromEntries(
      FIELD_NAMES.map((name) => [name, validateField(name, formData[name])])
    )
    setErrors(nextErrors)
    const firstInvalid = FIELD_NAMES.find((name) => nextErrors[name])
    if (firstInvalid) {
      setStatus("idle")
      form?.elements[firstInvalid]?.focus()
      return
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setSubmitError(`${translate(CONTACT_FORM_ERRORS.notConfigured)} ${CONTACT_EMAIL}.`)
      setStatus("error")
      return
    }

    const name = formData.user_name.trim()
    const email = formData.user_email.trim()
    setStatus("sending")

    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          user_name: name,
          user_email: email,
          // El formulario ya no tiene campo de asunto; se genera para la plantilla.
          user_subject: `Portfolio: mensaje de ${name}`,
          message: formData.message.trim(),
        },
        PUBLIC_KEY
      )
      .then(
        () => {
          setSentTo(email)
          setFormData(EMPTY_FORM)
          setErrors({})
          setStatus("sent")
        },
        () => {
          setSubmitError(`${translate(CONTACT_FORM_ERRORS.failed)} ${CONTACT_EMAIL}.`)
          setStatus("error")
        }
      )
  }

  return {
    formData,
    errors,
    status,
    submitError,
    sentTo,
    formRef,
    handleChange,
    handleBlur,
    handleSubmit,
  }
}
