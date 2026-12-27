import { experience } from "./experienceData"
import { Reveal } from "../motion/Reveal"
import { TimelineItem } from "../motion/TimelineItem"

export const Experience = () => {
  return (
    <section
      className="py-16 px-4 sm:px-6 lg:px-8 bg-background dark:bg-backgroundDark"
      id="experience"
      data-section="experience"
    >
      <div className="max-w-4xl mx-auto">
        <Reveal
          as="h2"
          className="section-title mb-12 text-center text-gray-900 dark:text-gray-200"
        >
          Experiencia profesional
        </Reveal>

        <ol>
          {experience.map((item) => (
            <TimelineItem
              key={item.role + item.period}
              className="pb-10 last:mb-10 last:pb-0 [--dot-top:0.375rem] [--indent:1.5rem]"
            >
              <span className="font-mono text-xs font-medium uppercase tracking-wider tabular-nums text-primaryInk dark:text-primaryDark">
                {item.period}
              </span>

              <h3 className="font-display text-lg lg:text-2xl font-semibold tracking-tight text-gray-900 dark:text-white mt-1">
                {item.role}
                {item.company && (
                  <span className="text-gray-500 dark:text-gray-400 font-normal">
                    {" "}
                    · {item.company}
                  </span>
                )}
              </h3>

              {item.location && (
                <p className="text-sm text-gray-400 dark:text-gray-500 mb-2">
                  {item.location}
                </p>
              )}

              <p className="mb-4 max-w-prose text-base leading-relaxed font-normal text-gray-600 dark:text-gray-400">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 font-mono text-xs rounded-full bg-violet-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </TimelineItem>
          ))}
        </ol>
      </div>
    </section>
  )
}
