import { useScrollLine } from "../../hooks/useScrollLine"
import { useTranslation } from "../../hooks/useTranslation"
import { translate } from "../../i18n/translation"
import { Reveal } from "../motion/Reveal"
import { education, experience, type TimelineEntry } from "./experienceData"

const entryClass = "pb-11 pl-9 last:pb-0 md:pb-15 md:pl-11"
const entryGrid = "grid gap-3 md:grid-cols-[18rem_1fr] md:gap-11"
const entryBody = "leading-relaxed text-gray-600 dark:text-gray-300"

const EntryHeading = ({ period, role, company, location }: TimelineEntry) => (
  <div>
    <p className="font-mono text-xs font-medium uppercase tracking-wider tabular-nums text-primaryInk dark:text-primaryDark">
      {translate(period)}
    </p>
    <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
      {translate(role)}
    </h3>
    <p className="mt-0.5 font-display text-lg font-semibold text-primaryInk dark:text-primaryDark">
      {translate(company)}
    </p>
    <p className="text-sm text-gray-500 dark:text-gray-400">{translate(location)}</p>
  </div>
)

const EntrySummary = ({ summary, achievements }: TimelineEntry) => (
  <>
    <p className="max-w-[64ch]">{translate(summary)}</p>
    <ul className="mt-2.5 max-w-[66ch] list-disc space-y-1.5 pl-4.5 marker:text-primary dark:marker:text-primaryDark">
      {achievements.map((achievement) => (
        <li key={translate(achievement)}>{translate(achievement)}</li>
      ))}
    </ul>
  </>
)

export const Experience = () => {
  const t = useTranslation({
    title: { es: "Experiencia y formación", en: "Experience & Education" },
  })
  const listRef = useScrollLine<HTMLOListElement>()

  return (
    <section
      className="py-16 px-4 sm:px-6 lg:px-8 bg-background dark:bg-backgroundDark"
      id="experience"
      data-section="experience"
    >
      <Reveal
        as="h2"
        className="section-title mb-12 text-center text-gray-900 dark:text-gray-200"
      >
        {t.title}
      </Reveal>

      <ol ref={listRef} className="scroll-line mx-auto max-w-265">
        {experience.map((item) => (
          <li key={translate(item.role) + translate(item.period)} className={entryClass}>
            <Reveal className={entryGrid}>
              <EntryHeading {...item} />

              <div className={entryBody}>
                <EntrySummary {...item} />
                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <li
                      key={translate(tech)}
                      className="rounded-full bg-violet-50 px-3 py-1 font-mono text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                    >
                      {translate(tech)}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
        <li className={entryClass}>
          <Reveal className={entryGrid}>
            <EntryHeading {...education} />
            <div className={entryBody}>
              <EntrySummary {...education} />
            </div>
          </Reveal>
        </li>
      </ol>
    </section>
  )
}
