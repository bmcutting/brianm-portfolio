import { SkillsGrid } from "./SkillsGrid"
import { Reveal } from "../motion/Reveal"
import { useTranslation } from "../../hooks/useTranslation"

export const Skills = () => {
  const t = useTranslation({
    title: { es: "Habilidades", en: "Skills" },
  })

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
        {t.title}
      </Reveal>
      <SkillsGrid />
    </section>
  )
}
