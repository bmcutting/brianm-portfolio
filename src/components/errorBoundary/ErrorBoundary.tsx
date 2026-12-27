import { Component, type ReactNode } from "react"
import { homePath } from "../../i18n/language"
import { translate } from "../../i18n/translation"
import { ERROR_BOUNDARY_TRANSLATIONS as TEXTS } from "./error-boundary.translations"

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  handleReload = () => {
    window.location.assign(homePath)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          {translate(TEXTS.title)}
        </h1>
        <p className="mt-2 max-w-md text-gray-600 dark:text-gray-400">
          {translate(TEXTS.description)}
        </p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <button
            type="button"
            onClick={this.handleReload}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            {translate(TEXTS.backHome)}
          </button>
          <a
            href="mailto:bmoralescutting@gmail.com"
            className="border border-gray-300 dark:border-gray-600 font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {translate(TEXTS.contact)}
          </a>
        </div>
      </main>
    )
  }
}
