import type { ReactNode } from "react"
import { FiArrowUpRight } from "react-icons/fi"
import { CopyButton } from "./CopyButton"
import { ShareButton } from "../share/ShareButton"
import { useTranslation } from "../../hooks/useTranslation"
import { CONTACT_TRANSLATIONS } from "./contact.translations"
import { CONTACT_EMAIL } from "../../hooks/useContactForm"

const CONTACT_PHONE = "+34659588759"
const CONTACT_PHONE_DISPLAY = "+34 659 58 87 59"

const InfoRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="grid grid-cols-1 sm:grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1 py-3.5 border-t border-gray-200 dark:border-white/10">
    <dt className="font-mono text-xs uppercase tracking-wider text-gray-600 dark:text-gray-400">
      {label}
    </dt>
    <dd className="min-w-0 font-semibold">{children}</dd>
  </div>
)

const ExternalLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-between gap-4 hover:text-primaryInk dark:hover:text-primaryDark transition-colors"
  >
    <span>{children}</span>
    <FiArrowUpRight
      aria-hidden="true"
      className="shrink-0 text-lg text-primaryInk dark:text-primaryDark"
    />
  </a>
)

export const ContactInfo = () => {
  const t = useTranslation(CONTACT_TRANSLATIONS)

  return (
    <div>
      <h2 className="section-title leading-none mb-3">{t.title}</h2>
      <p className="max-w-sm text-gray-600 dark:text-gray-400">{t.description}</p>

      <dl className="mt-8 border-b border-gray-200 dark:border-white/10">
        <InfoRow label={t.email}>
          <div className="flex items-center justify-between gap-4">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="min-w-0 break-words hover:text-primaryInk dark:hover:text-primaryDark transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
            <CopyButton text={CONTACT_EMAIL} label={t.email.toLowerCase()} />
          </div>
        </InfoRow>
        <InfoRow label={t.phone}>
          <div className="flex items-center justify-between gap-4">
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="min-w-0 break-words hover:text-primaryInk dark:hover:text-primaryDark transition-colors"
            >
              {CONTACT_PHONE_DISPLAY}
            </a>
            <CopyButton text={CONTACT_PHONE} label={t.phone.toLowerCase()} />
          </div>
        </InfoRow>
        <InfoRow label="LinkedIn">
          <ExternalLink href="https://www.linkedin.com/in/brian-michel-morales-cutting">
            {t.viewProfile}
            <span className="sr-only"> {t.ofLinkedIn}</span>
          </ExternalLink>
        </InfoRow>
        <InfoRow label="GitHub">
          <ExternalLink href="https://github.com/bmcutting">@bmcutting</ExternalLink>
        </InfoRow>
        <InfoRow label={t.location}>{t.locationValue}</InfoRow>
        <InfoRow label={t.status}>
          <span className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-primary dark:bg-primaryDark"
            />
            {t.statusValue}
          </span>
        </InfoRow>
      </dl>

      <ShareButton />
    </div>
  )
}
