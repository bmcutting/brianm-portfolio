import { useCallback, useState } from "react"
import { projects, type Project } from "./projects"
import { ViewMore } from "./ViewMore"
import { ProjectRow } from "./ProjectRow"
import { Articles } from "./Articles"
import { useModal } from "../../hooks/useModal"
import { Reveal } from "../motion/Reveal"

export const ProjectPage = () => {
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
        Mis Proyectos
      </Reveal>
      <div className="mx-auto mb-24 grid max-w-6xl gap-14 lg:gap-22">
        {projects.map((project) => (
          <ProjectRow key={project.title} project={project} onOpen={setSelectedProject} />
        ))}
      </div>

      <Articles />

      {selectedProject && (
        <ViewMore selectedProject={selectedProject} onClose={closeProject} />
      )}
    </section>
  )
}
