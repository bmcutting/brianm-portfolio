import type { IconType } from "react-icons"
import type { Translatable } from "../../i18n/translation"
import { DiVisualstudio } from "react-icons/di"
import { LuCable, LuDatabase, LuFlaskConical, LuLayers, LuNetwork } from "react-icons/lu"
import {
  SiCss3,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMqtt,
  SiTailwindcss,
  SiVite,
} from "react-icons/si"
import Cs from "../../assets/icons/cs.svg"
import Dotnet from "../../assets/icons/dotnet.svg"
import Postgresql from "../../assets/icons/postgresql.svg"
import React from "../../assets/icons/react.svg"
import TypeScript from "../../assets/icons/typescript.svg"

export const mainHabilities: { img: string; label: string }[] = [
  { img: Cs, label: "C#" },
  { img: Dotnet, label: ".NET" },
  { img: React, label: "React" },
  { img: TypeScript, label: "TypeScript" },
  { img: Postgresql, label: "PostgreSQL" },
]

// Las que no tienen logo propio en react-icons llevan un símbolo genérico
export const otherHabilities: { icon: IconType; label: Translatable }[] = [
  { icon: SiJavascript, label: "JavaScript" },
  { icon: SiTailwindcss, label: "Tailwind CSS" },
  { icon: SiHtml5, label: "HTML" },
  { icon: SiCss3, label: "CSS" },
  { icon: SiVite, label: "Vite" },
  { icon: LuDatabase, label: "Entity Framework Core" },
  { icon: LuFlaskConical, label: "xUnit" },
  { icon: LuLayers, label: { es: "CQRS y DDD", en: "CQRS & DDD" } },
  { icon: LuCable, label: "Modbus TCP" },
  { icon: LuNetwork, label: "PROFINET" },
  { icon: SiMqtt, label: "MQTT" },
  { icon: SiGit, label: "Git" },
  { icon: SiGithub, label: "GitHub" },
  { icon: DiVisualstudio, label: "Visual Studio" },
]
