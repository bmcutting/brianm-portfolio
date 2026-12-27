import { createContext } from "react"

interface ActiveSectionContextValue {
  activeSection: string
  setActiveSection: (sectionId: string) => void
}

export const ActiveSectionContext = createContext<ActiveSectionContextValue | null>(null)
