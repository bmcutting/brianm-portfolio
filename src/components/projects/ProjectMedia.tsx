import { translate } from "../../i18n/translation"
import type { Project } from "./projects"

interface PictureProps {
  src: string
  alt: string
  className: string
}

const Picture = ({ src, alt, className }: PictureProps) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    decoding="async"
    width="1200"
    height="600"
    className={`object-cover ${className}`}
  />
)

interface ProjectMediaProps {
  project: Project
  className: string
}

// Si el proyecto tiene imagen para el tema oscuro, se muestra la que toque según el tema.
export const ProjectMedia = ({ project, className }: ProjectMediaProps) => {
  const { image, imageDark, imageAlt, title } = project
  const alt = translate(imageAlt ?? title)

  if (!imageDark)
    return <Picture src={translate(image)} alt={alt} className={className} />

  return (
    <>
      <Picture src={translate(image)} alt={alt} className={`dark:hidden ${className}`} />
      <Picture
        src={translate(imageDark)}
        alt={alt}
        className={`hidden dark:block ${className}`}
      />
    </>
  )
}
