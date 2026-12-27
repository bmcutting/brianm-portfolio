import { Intro } from "../intro/Intro"
import { Experience } from "../experience/Experience"
import { ProjectPage } from "../projects/ProjectPage"
import { Skills } from "../skills/Skills"
import { CertificationsPage } from "../projects/CertificationsPage"
import { ContactPage } from "../contact/ContactPage"

export const Page = () => {
  return (
    <div>
      <Intro />
      <Experience />
      <ProjectPage />
      <Skills />
      <CertificationsPage />
      <ContactPage />
    </div>
  )
}
