import { FiArrowUpRight } from "react-icons/fi"
import { ProjectMedia } from "./ProjectMedia"
import { useTranslation } from "../../hooks/useTranslation"
import { translate } from "../../i18n/translation"
import { PROJECTS_TRANSLATIONS } from "./projects.translations"
import { Reveal } from "../motion/Reveal"
import type { Project } from "./projects"

interface ProjectLinkProps {
  href: string
  label: string
  title: string
}

const ProjectLink = ({ href, label, title }: ProjectLinkProps) => {
  const t = useTranslation(PROJECTS_TRANSLATIONS)

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-semibold text-primaryInk dark:text-primaryDark hover:underline underline-offset-4"
    >
      {label}
      <span className="sr-only">
        {" "}
        {t.of} {title}
      </span>
      <FiArrowUpRight aria-hidden="true" />
    </a>
  )
}

interface ProjectRowProps {
  project: Project
  onOpen: (project: Project) => void
}

// En escritorio, la imagen alterna de lado en cada fila; en móvil va siempre arriba.
export const ProjectRow = ({ project, onOpen }: ProjectRowProps) => {
  const { subtitle, description, stack, github, article, deploy } = project
  const t = useTranslation(PROJECTS_TRANSLATIONS)
  const title = translate(project.title)

  return (
    <article className="group grid items-center gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-13 lg:even:grid-cols-[1fr_1.35fr]">
      <Reveal className="lg:[--from-x:-2.5rem] lg:[--from-y:0px] lg:group-even:order-2 lg:group-even:[--from-x:2.5rem]">
        <ProjectMedia
          project={project}
          className="w-full aspect-2/1 rounded-2xl border border-gray-200 dark:border-white/15"
        />
      </Reveal>
      <Reveal>
        <h3 className="font-display text-2xl lg:text-4xl font-semibold tracking-tight">
          {title}
        </h3>
        <p className="mt-1 mb-3 font-semibold text-primaryInk dark:text-primaryDark">
          {translate(subtitle)}
        </p>
        <p className="max-w-[60ch] leading-relaxed text-gray-600 dark:text-gray-300">
          {translate(description)}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 px-2.5 py-1 font-mono text-xs text-gray-600 dark:text-gray-300"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="cursor-pointer rounded-lg bg-primary dark:bg-primaryDark px-5 py-2.5 font-semibold text-gray-950 dark:text-backgroundDark transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryInk dark:focus-visible:outline-primaryDark"
          >
            {t.more}
            <span className="sr-only">
              {" "}
              {t.moreAbout} {title}
            </span>
          </button>
          {github && <ProjectLink href={github} label="GitHub" title={title} />}
          {article && <ProjectLink href={article} label={t.article} title={title} />}
          {deploy && <ProjectLink href={deploy} label={t.web} title={title} />}
        </div>
      </Reveal>
    </article>
  )
}
