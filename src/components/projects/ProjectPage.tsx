import { useCallback, useState } from "react"
import { projects, type Project } from "./projects"
import { ViewMore } from "./ViewMore"
import { ProjectRow } from "./ProjectRow"
import { Articles } from "./Articles"
import { useModal } from "../../hooks/useModal"
import { useTranslation } from "../../hooks/useTranslation"
import { translate } from "../../i18n/translation"
import { PROJECTS_TRANSLATIONS } from "./projects.translations"
import { Reveal } from "../motion/Reveal"

export const ProjectPage = () => {
  const t = useTranslation(PROJECTS_TRANSLATIONS)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const closeProject = useCallback(() => setSelectedProject(null), [])
  useModal(selectedProject !== null, closeProject)

  return (
    <section
      className="min-h-screen overflow-x-clip bg-white dark:bg-backgroundDark text-black dark:text-white px-6 py-12"
      id="projects"
      data-section="projects"
    >
      <Reveal as="h2" className="section-title text-center mb-12">
        {t.title}
      </Reveal>
      <div className="mx-auto mb-24 grid max-w-6xl gap-14 lg:gap-22">
        {projects.map((project) => (
          <ProjectRow
            key={translate(project.title)}
            project={project}
            onOpen={setSelectedProject}
          />
        ))}
      </div>

      <Articles />

      {selectedProject && (
        <ViewMore selectedProject={selectedProject} onClose={closeProject} />
      )}
    </section>
  )
}
