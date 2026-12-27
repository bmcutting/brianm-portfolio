import type { Translatable } from "../../i18n/translation"

export interface TimelineEntry {
  role: Translatable
  company: Translatable
  period: Translatable
  location: Translatable
  summary: Translatable
  achievements: Translatable[]
}

interface ExperienceItem extends TimelineEntry {
  stack: Translatable[]
}

export const experience: ExperienceItem[] = [
  {
    role: { es: "Desarrollador Frontend", en: "Frontend Developer" },
    company: "DealerNode",
    period: { es: "Dic 2025 – Actualidad", en: "Dec 2025 – Present" },
    location: { es: "Remoto", en: "Remote" },
    summary: {
      es: "ERP en producción que usan entre 10 y 20 concesionarios.",
      en: "ERP used in production by 10–20 car dealerships.",
    },
    achievements: [
      {
        es: "Desarrollé gran parte del CRM, con mensajería en tiempo real.",
        en: "Built much of the CRM, including real-time messaging.",
      },
      {
        es: "Pasé los cobros de Excel al ERP con un calendario, y añadí enlaces de pago y reembolsos.",
        en: "Moved payment collection from Excel into the ERP with a calendar, and added payment links and refunds.",
      },
      {
        es: "Añadí el histórico de inventario y más de 100 archivos de pruebas.",
        en: "Added inventory history and more than 100 test files.",
      },
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS 4",
      "React Router 7",
      "Axios",
    ],
  },
  {
    role: { es: "Desarrollador Backend .NET", en: ".NET Backend Developer" },
    company: { es: "App de paquetería", en: "Parcel delivery app" },
    period: { es: "Oct 2025 – Dic 2025", en: "Oct 2025 – Dec 2025" },
    location: { es: "La Habana, Cuba", en: "Havana, Cuba" },
    summary: {
      es: "API REST de una aplicación de paquetería.",
      en: "REST API for a parcel delivery application.",
    },
    achievements: [
      {
        es: "Desarrollé endpoints CRUD en C# con consultas a PostgreSQL.",
        en: "Built CRUD endpoints in C# backed by PostgreSQL queries.",
      },
      {
        es: "Hice el módulo que genera los informes en PDF.",
        en: "Built the module that generates PDF reports.",
      },
    ],
    stack: [".NET", "C#", { es: "APIs REST", en: "REST APIs" }, "PostgreSQL"],
  },
  {
    role: { es: "Desarrollador de Software", en: "Software Developer" },
    company: "EMSI FARMA TECH",
    period: { es: "Ago 2024 – Jul 2025", en: "Aug 2024 – Jul 2025" },
    location: {
      es: "Prácticas y tesis · La Habana, Cuba",
      en: "Internship and thesis · Havana, Cuba",
    },
    summary: {
      es: "Capa de borde de un MES, el sistema que gestiona la producción de una planta.",
      en: "Edge layer of an MES, the system that manages production in a plant.",
    },
    achievements: [
      {
        es: "Conecté el MES con equipos industriales por Modbus TCP, MQTT y PROFINET (PLC Siemens S7). Investigué también Modbus RTU.",
        en: "Connected the MES to industrial equipment over Modbus TCP, MQTT and PROFINET (Siemens S7 PLCs). Also researched Modbus RTU.",
      },
      {
        es: "Desarrollé la detección de alarmas y eventos de auditoría, con 71 pruebas unitarias.",
        en: "Built alarm and audit event detection, with 71 unit tests.",
      },
    ],
    stack: [".NET", "C#", "PostgreSQL", "Modbus", "PROFINET", "S7", "MQTT"],
  },
]

export const education: TimelineEntry = {
  role: { es: "Ingeniería en Automática", en: "Degree in Automation Engineering" },
  company: "CUJAE",
  period: "2025",
  location: { es: "La Habana, Cuba", en: "Havana, Cuba" },
  summary: {
    es: "Ingeniería que une software, electrónica y control de procesos industriales.",
    en: "A degree combining software, electronics and industrial process control.",
  },
  achievements: [
    {
      es: "Programación avanzada, microprocesadores, instrumentación y sistemas de automatización.",
      en: "Advanced programming, microprocessors, instrumentation and automation systems.",
    },
    {
      es: "Tesis sobre un sistema MES en EMSI Farma, calificada con la nota máxima.",
      en: "Thesis on an MES at EMSI Farma, awarded the highest possible grade.",
    },
    {
      es: "Índice académico de 4,51 sobre 5.",
      en: "Grade point average of 4.51 out of 5.",
    },
  ],
}
