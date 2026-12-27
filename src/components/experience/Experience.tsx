import { useScrollLine } from "../../hooks/useScrollLine"
import { Reveal } from "../motion/Reveal"
import { education, experience, type TimelineEntry } from "./experienceData"

const entryClass = "pb-11 pl-9 last:pb-0 md:pb-15 md:pl-11"
const entryGrid = "grid gap-3 md:grid-cols-[18rem_1fr] md:gap-11"
const entryBody = "leading-relaxed text-gray-600 dark:text-gray-300"

const EntryHeading = ({ period, role, company, location }: TimelineEntry) => (
  <div>
    <p className="font-mono text-xs font-medium uppercase tracking-wider tabular-nums text-primaryInk dark:text-primaryDark">
      {period}
    </p>
    <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
      {role}
    </h3>
    <p className="mt-0.5 font-display text-lg font-semibold text-primaryInk dark:text-primaryDark">
      {company}
    </p>
    <p className="text-sm text-gray-500 dark:text-gray-400">{location}</p>
  </div>
)

const EntrySummary = ({ summary, achievements }: TimelineEntry) => (
  <>
    <p className="max-w-[64ch]">{summary}</p>
    <ul className="mt-2.5 max-w-[66ch] list-disc space-y-1.5 pl-4.5 marker:text-primary dark:marker:text-primaryDark">
      {achievements.map((achievement) => (
        <li key={achievement}>{achievement}</li>
      ))}
    </ul>
  </>
)

export const Experience = () => {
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
        Experiencia y formación
      </Reveal>

      <ol ref={listRef} className="scroll-line mx-auto max-w-265">
        {experience.map((item) => (
          <li key={item.role + item.period} className={entryClass}>
            <Reveal className={entryGrid}>
              <EntryHeading {...item} />

              <div className={entryBody}>
                <EntrySummary {...item} />
                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-violet-50 px-3 py-1 font-mono text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                    >
                      {tech}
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
