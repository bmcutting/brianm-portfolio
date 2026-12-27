import { SkillsGrid } from "./SkillsGrid"
import { Timeline } from "./Timeline"
import { Reveal } from "../motion/Reveal"

export const About = () => {
  return (
    <section
      className="py-10 px-4 sm:px-6 lg:px-8 bg-background dark:bg-backgroundDark"
      id="about-me"
      data-section="about-me"
    >
      <div className="max-w-4/5 md:max-w-full mx-auto">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-center">
          <Reveal
            as="h2"
            className="section-title mb-8 text-center text-gray-900 dark:text-gray-200"
          >
            Acerca de mí
          </Reveal>
          <Timeline />
        </div>
        <div className="mt-16 lg:mt-24">
          <Reveal
            as="h2"
            className="section-title mb-8 text-center text-gray-900 dark:text-gray-200 lg:mb-12"
          >
            Habilidades
          </Reveal>
          <SkillsGrid />
        </div>
      </div>
    </section>
  )
}
