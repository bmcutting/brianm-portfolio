interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  summary: string
  achievements: string[]
  stack: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: "Desarrollador Frontend",
    company: "DealerNode",
    period: "Dic 2025 – Actualidad",
    location: "Remoto",
    summary: "ERP en producción que usan entre 10 y 20 concesionarios.",
    achievements: [
      "Desarrollé gran parte del CRM, con mensajería en tiempo real.",
      "Pasé los cobros de Excel al ERP con un calendario, y añadí enlaces de pago y reembolsos.",
      "Añadí el histórico de inventario y más de 100 archivos de pruebas.",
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
    role: "Desarrollador Backend .NET",
    company: "App de paquetería",
    period: "Oct 2025 – Dic 2025",
    location: "La Habana, Cuba",
    summary: "API REST de una aplicación de paquetería.",
    achievements: [
      "Desarrollé endpoints CRUD en C# con consultas a PostgreSQL.",
      "Hice el módulo que genera los informes en PDF.",
    ],
    stack: [".NET", "C#", "APIs REST", "PostgreSQL"],
  },
  {
    role: "Desarrollador de Software",
    company: "EMSI FARMA TECH",
    period: "Ago 2024 – Jul 2025",
    location: "Prácticas y tesis · La Habana, Cuba",
    summary:
      "Capa de borde de un MES, el sistema que gestiona la producción de una planta.",
    achievements: [
      "Conecté el MES con equipos industriales por Modbus TCP, MQTT y PROFINET (PLC Siemens S7). Investigué también Modbus RTU.",
      "Desarrollé la detección de alarmas y eventos de auditoría, con 71 pruebas unitarias.",
    ],
    stack: [".NET", "C#", "PostgreSQL", "Modbus", "PROFINET", "S7", "MQTT"],
  },
]
