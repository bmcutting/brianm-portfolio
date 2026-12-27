import { SkillsGrid } from "./SkillsGrid"
import { Timeline } from "./Timeline"

export const About = () => {
  return (
    <section
      className="py-10 px-4 sm:px-6 lg:px-8 bg-background dark:bg-backgroundDark"
      id="about-me"
      data-section="about-me"
    >
      <div className="max-w-4/5 md:max-w-full mx-auto">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-center">
          <h2 className="section-title mb-8 text-center text-gray-900 dark:text-gray-200">
            Acerca de mí
          </h2>
          <Timeline />
        </div>
        <div className="mt-16 lg:mt-24">
          <h2 className="section-title mb-8 text-center text-gray-900 dark:text-gray-200 lg:mb-12">
            Habilidades
          </h2>
          <SkillsGrid />
        </div>
      </div>
    </section>
  )
}
