import { useScrollLine } from "../../hooks/useScrollLine"
import { Reveal } from "../motion/Reveal"
import { experience } from "./experienceData"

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
        Experiencia profesional
      </Reveal>

      <ol ref={listRef} className="scroll-line mx-auto max-w-265">
        {experience.map((item) => (
          <li
            key={item.role + item.period}
            className="pb-11 pl-9 last:pb-0 md:pb-15 md:pl-11"
          >
            <Reveal className="grid gap-3 md:grid-cols-[18rem_1fr] md:gap-11">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-wider tabular-nums text-primaryInk dark:text-primaryDark">
                  {item.period}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                  {item.role}
                </h3>
                <p className="mt-0.5 font-display text-lg font-semibold text-primaryInk dark:text-primaryDark">
                  {item.company}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.location}
                </p>
              </div>

              <div className="leading-relaxed text-gray-600 dark:text-gray-300">
                <p className="max-w-[64ch]">{item.summary}</p>
                <ul className="mt-2.5 max-w-[66ch] list-disc space-y-1.5 pl-4.5 marker:text-primary dark:marker:text-primaryDark">
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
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
      </ol>
    </section>
  )
}
