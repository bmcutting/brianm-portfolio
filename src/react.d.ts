import "react"

// Permite pasar variables CSS (por ejemplo, --i) en la prop style.
declare module "react" {
  interface CSSProperties {
    [variable: `--${string}`]: string | number | undefined
  }
}
