interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  description: string
  stack: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: "Desarrollador Frontend",
    company: "DealerNode",
    period: "Diciembre 2025 – Actualidad",
    location: "Remoto",
    description:
      "Desarrollo el frontend de un ERP para concesionarios: el CRM con mensajería en tiempo real, el calendario de cobros, los enlaces de pago y reembolsos, y el histórico de inventario. Integro las API REST con servicios HTTP tipados y un patrón Mapper (DTO → dominio).",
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
    company: "",
    period: "Octubre 2025 – Diciembre 2025",
    location: "La Habana, Cuba",
    description:
      "Desarrollo de funcionalidades para la API REST de una aplicación de paquetería en .NET / C#. Implementación de endpoints CRUD y consultas a base de datos PostgreSQL, y desarrollo del módulo de generación de informes en PDF.",
    stack: [".NET", "C#", "APIs REST", "PostgreSQL"],
  },
  {
    role: "Desarrollador de Software (Prácticas profesionales)",
    company: "EMSI FARMA TECH",
    period: "Agosto 2024 – Julio 2025",
    location: "La Habana, Cuba",
    description:
      "Desarrollé parte de la capa de borde (edge) de un MES, un sistema de gestión de la producción. Investigué Modbus TCP/RTU, PROFINET y MQTT, e implementé la comunicación por Modbus TCP, MQTT y PROFINET con PLC Siemens S7, además de la detección de alarmas y eventos de auditoría.",
    stack: [".NET", "C#", "PostgreSQL", "Modbus", "PROFINET", "S7", "MQTT"],
  },
]
