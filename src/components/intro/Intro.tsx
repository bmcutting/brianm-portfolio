import Brian from "../../assets/images/BrianPic.webp"
import { FaFileDownload, FaGithub, FaLinkedinIn } from "react-icons/fa"
import { language } from "../../i18n/language"
import { useTranslation } from "../../hooks/useTranslation"
import { INTRO_TRANSLATIONS } from "./intro.translations"

const highlight = "animate-soft-pulse drop-shadow-md"
const DotNet = () => <strong className={`text-[#7c5cff] ${highlight}`}>.NET (C#)</strong>
const ReactName = () => (
  <strong className={`text-[#087ea4] dark:text-[#61dafb] ${highlight}`}>React</strong>
)
const TypeScript = () => (
  <strong className={`text-[#3178c6] ${highlight}`}>TypeScript</strong>
)

// Va aquí y no en intro.translations.ts porque lleva las tecnologías resaltadas.
const SUMMARY = {
  es: (
    <>
      Ingeniero en Automática con perfil híbrido entre automatización industrial y
      desarrollo fullstack. Backend con <DotNet /> y PostgreSQL, frontend con{" "}
      <ReactName /> y <TypeScript />, e integración de dispositivos industriales mediante
      Modbus, PROFINET, S7 y MQTT.
    </>
  ),
  en: (
    <>
      Automation engineer with a hybrid background in industrial automation and full-stack
      development. Backend with <DotNet /> and PostgreSQL, frontend with <ReactName /> and{" "}
      <TypeScript />, plus industrial device integration over Modbus, PROFINET, S7 and
      MQTT.
    </>
  ),
}

export const Intro = () => {
  const t = useTranslation(INTRO_TRANSLATIONS)

  return (
    <section
      className="min-h-screen w-full grid lg:grid-cols-2 grid-cols-1 pt-[6vh] md:pt-[10vh] px-4 sm:px-6 lg:px-8
    bg-background dark:bg-backgroundDark dark:text-gray-200"
      id="intro"
      data-section="intro"
    >
      <div className="h-full flex items-center justify-center max-sm:items-start py-8 order-2 lg:order-1 lg:py-0">
        <div className="max-w-2xl mx-auto lg:ml-5 text-center lg:text-left">
          <h1 className="font-display mb-4 md:mb-6">
            <span className="block text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-gray-600 dark:text-gray-400">
              {t.greeting}
            </span>{" "}
            <span className="inline-block mt-2 pb-1 border-b-2 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-none text-primary dark:text-primaryDark">
              Brian Michel
            </span>
          </h1>
          <p
            className="flex items-center justify-center lg:justify-start gap-3 mb-4 md:mb-6 font-mono text-sm sm:text-base font-medium uppercase tracking-[0.18em]
            before:h-0.5 before:w-7 before:bg-primary dark:before:bg-primaryDark"
          >
            {t.role}
          </p>
          <p className="max-w-[60ch] mx-auto lg:mx-0 text-base sm:text-lg md:text-xl leading-relaxed text-gray-600 dark:text-gray-400">
            {SUMMARY[language]}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center order-1 lg:order-2 flex-col">
        <div
          className="aspect-square w-full max-w-[250px] sm:max-w-[350px] md:max-w-[400px] lg:max-w-[500px] 
          rounded-full overflow-hidden flex items-center justify-center
        bg-primary dark:bg-primaryDark dark:shadow-gray-800/30 shadow-xl
          border-4 border-white dark:border-black"
        >
          <img
            src={Brian}
            alt="Brian Michel Morales Cutting"
            width="700"
            height="700"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={t.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-lg bg-primary dark:bg-primaryDark px-5 py-2.5 font-semibold text-gray-950 dark:text-backgroundDark transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryInk dark:focus-visible:outline-primaryDark"
          >
            <FaFileDownload aria-hidden="true" />
            {t.downloadCv}
          </a>
          <a
            href="https://github.com/bmcutting"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="px-3 py-2.5 bg-gray-800 hover:bg-gray-700 text-white rounded duration-400 hover:scale-110 transition-transform"
          >
            <FaGithub aria-hidden="true" className="text-[22px]" />
          </a>
          <a
            href="https://www.linkedin.com/in/brian-michel-morales-cutting"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="px-3 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded duration-400 hover:scale-110 transition-transform"
          >
            <FaLinkedinIn aria-hidden="true" className="text-[22px]" />
          </a>
        </div>
      </div>
    </section>
  )
}
