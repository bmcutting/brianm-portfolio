import { SkillsGrid } from "./SkillsGrid"
import { Reveal } from "../motion/Reveal"

export const Skills = () => {
  return (
    <section
      className="py-16 px-4 sm:px-6 lg:px-8 bg-background dark:bg-backgroundDark"
      id="skills"
      data-section="skills"
    >
      <Reveal
        as="h2"
        className="section-title mb-12 text-center text-gray-900 dark:text-gray-200"
      >
        Habilidades
      </Reveal>
      <SkillsGrid />
    </section>
  )
}
