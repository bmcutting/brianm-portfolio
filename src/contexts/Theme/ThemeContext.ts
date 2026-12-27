import { createContext } from "react"

export type Theme = "light" | "dark"

interface ThemeContextValue {
  theme: Theme
  handleChangeTheme: (newTheme: Theme) => void
}

export const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  handleChangeTheme: () => {},
})
