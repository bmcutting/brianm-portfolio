import type { Translatable } from "../../i18n/translation"
import DealerNode from "../../assets/images/dealernode.webp"
import DeviceChannelLight from "../../assets/images/deviceChannel-light.webp"
import DeviceChannelDark from "../../assets/images/deviceChannel-dark.webp"
import DeviceChannelEnLight from "../../assets/images/deviceChannel-en-light.webp"
import DeviceChannelEnDark from "../../assets/images/deviceChannel-en-dark.webp"
import MesTesisLight from "../../assets/images/mesTesis-light.webp"
import MesTesisDark from "../../assets/images/mesTesis-dark.webp"
import MesTesisEnLight from "../../assets/images/mesTesis-en-light.webp"
import MesTesisEnDark from "../../assets/images/mesTesis-en-dark.webp"

interface ProjectDetail {
  label: Translatable
  text?: Translatable
  items?: Translatable[]
}

export interface Project {
  title: Translatable
  subtitle: Translatable
  stack: string[]
  description: Translatable
  details: ProjectDetail[]
  github: string | null
  deploy: string | null
  article?: string
  image: Translatable
  imageDark?: Translatable
  imageAlt?: Translatable
}

export const projects: Project[] = [
  {
    title: "DeviceChannel",
    subtitle: { es: "Interfaz multiprotocolo", en: "Multi-protocol interface" },
    stack: ["C#", ".NET 9", "NModbus", "MQTTnet"],
    article:
      "https://dev.to/bmcutting/una-interfaz-de-software-para-protocolos-industriales-15g9",
    description: {
      es: "Componente abierto en C# que puedes integrar en tu aplicación para centralizar los datos de dispositivos con distintos protocolos. Ya funciona con Modbus TCP y MQTT, y sigue en desarrollo.",
      en: "Open-source C# component you can integrate into your application to centralise data from devices that use different protocols. It already works with Modbus TCP and MQTT, and is still in development.",
    },
    details: [
      {
        label: { es: "Qué resuelve", en: "What it solves" },
        text: {
          es: "Cada protocolo entrega los datos a su manera. Con DeviceChannel, tu aplicación los recibe siempre en el mismo formato, sin saber qué protocolo hay debajo.",
          en: "Every protocol delivers data in its own way. With DeviceChannel, your application always receives it in the same format, without knowing which protocol is underneath.",
        },
      },
      {
        label: { es: "Cómo funciona", en: "How it works" },
        text: {
          es: "Tu código usa un único contrato, IDeviceChannel. Para añadir un protocolo, se implementa esa interfaz sin tocar los canales que ya existen.",
          en: "Your code uses a single contract, IDeviceChannel. To add a protocol, you implement that interface without touching the existing channels.",
        },
      },
      {
        label: { es: "Qué incluye", en: "What's included" },
        items: [
          {
            es: "Canales para Modbus TCP y MQTT.",
            en: "Channels for Modbus TCP and MQTT.",
          },
          {
            es: "Configuración de los dispositivos desde un archivo JSON.",
            en: "Device configuration from a JSON file.",
          },
          {
            es: "Errores previstos devueltos como resultado, sin excepciones.",
            en: "Expected errors returned as results, not exceptions.",
          },
          {
            es: "Un dispositivo Modbus simulado para probar sin hardware.",
            en: "A simulated Modbus device for testing without hardware.",
          },
          {
            es: "Una demo: una habitación de hospital con cinco dispositivos.",
            en: "A demo: a hospital room with five devices.",
          },
        ],
      },
      {
        label: { es: "Origen", en: "Background" },
        text: {
          es: "Nace de mi experiencia con la capa de borde de un MES y acompaña a mi artículo sobre protocolos industriales.",
          en: "It grew out of my experience with the edge layer of an MES and accompanies my article on industrial protocols.",
        },
      },
    ],
    github: "https://github.com/bmcutting/multi-protocol-device-interface",
    deploy: null,
    image: { es: DeviceChannelLight, en: DeviceChannelEnLight },
    imageDark: { es: DeviceChannelDark, en: DeviceChannelEnDark },
    imageAlt: {
      es: "Diagrama: tu aplicación usa IDeviceChannel y, por debajo, se conectan Modbus TCP, MQTT o cualquier otro protocolo que añadas",
      en: "Diagram: your application uses IDeviceChannel, with Modbus TCP, MQTT or any other protocol you add connected underneath",
    },
  },
  {
    title: "DealerNode",
    subtitle: { es: "ERP para concesionarios", en: "ERP for car dealerships" },
    stack: ["React 19", "TypeScript", "Tailwind CSS 4"],
    description: {
      es: "ERP que reúne en una sola aplicación lo que los concesionarios llevaban en hojas de Excel. Desarrollo funcionalidades completas del frontend con React y TypeScript.",
      en: "ERP that brings into one application what dealerships used to manage in Excel spreadsheets. I build complete frontend features with React and TypeScript.",
    },
    details: [
      {
        label: { es: "Problema", en: "Problem" },
        text: {
          es: "Los concesionarios gestionaban los pagos de sus clientes y otros procesos en hojas de Excel.",
          en: "Dealerships managed customer payments and other processes in Excel spreadsheets.",
        },
      },
      {
        label: { es: "Mi parte", en: "My role" },
        items: [
          {
            es: "CRM: mensajería con los clientes en tiempo real (WebSocket), con historial y archivos adjuntos.",
            en: "CRM: real-time customer messaging (WebSocket), with history and attachments.",
          },
          {
            es: "Calendario de cobros: vistas de mes, semana y día, cambio de fechas arrastrando y exportación a Excel y PDF.",
            en: "Payment calendar: month, week and day views, drag-and-drop rescheduling, and export to Excel and PDF.",
          },
          {
            es: "Pagos: gestión de enlaces de pago y reembolsos.",
            en: "Payments: management of payment links and refunds.",
          },
          {
            es: "Histórico de inventario: qué coches había en cualquier fecha y qué ha cambiado desde entonces.",
            en: "Inventory history: which cars were in stock on any date and what has changed since.",
          },
        ],
      },
      {
        label: { es: "Resultado", en: "Outcome" },
        text: {
          es: "La plataforma está en producción y la usan entre 10 y 20 concesionarios. Mi trabajo incluye más de 100 archivos de pruebas automatizadas.",
          en: "The platform is in production and used by 10–20 dealerships. My work includes more than 100 automated test files.",
        },
      },
    ],
    github: null,
    deploy: "https://www.dealernode.net/",
    image: DealerNode,
    imageAlt: {
      es: "Pantalla de inicio de DealerNode con datos de ejemplo",
      en: "DealerNode home screen with sample data",
    },
  },
  {
    title: {
      es: "Comunicación y alarmas para un MES",
      en: "Communication and alarms for an MES",
    },
    subtitle: { es: "Tesis de grado", en: "Bachelor's thesis" },
    stack: [".NET", "C#", "Modbus TCP", "PROFINET", "MQTT"],
    description: {
      es: "Módulo en .NET, desarrollado en EMSI Farma, que conecta un sistema de fabricación con equipos industriales y registra sus alarmas y eventos de auditoría.",
      en: ".NET module, developed at EMSI Farma, that connects a manufacturing system to industrial equipment and records its alarms and audit events.",
    },
    details: [
      {
        label: { es: "Problema", en: "Problem" },
        text: {
          es: "En una planta, cada equipo usa un protocolo distinto y avisa de sus alarmas a su manera. El MES necesitaba tratarlos a todos igual.",
          en: "In a plant, each machine uses a different protocol and reports alarms in its own way. The MES needed to treat them all the same.",
        },
      },
      {
        label: { es: "Mi parte", en: "My role" },
        items: [
          {
            es: "Interfaz común para comunicarse con los equipos por Modbus TCP, MQTT y PROFINET con PLC Siemens S7.",
            en: "Common interface for communicating with equipment over Modbus TCP, MQTT and PROFINET with Siemens S7 PLCs.",
          },
          {
            es: "Sistema que detecta y registra alarmas y eventos de auditoría, preparado para añadir nuevos métodos de detección.",
            en: "System that detects and records alarms and audit events, designed so new detection methods can be added.",
          },
        ],
      },
      {
        label: { es: "Resultado", en: "Outcome" },
        text: {
          es: "Superó 71 pruebas unitarias, una prueba de integración y pruebas con equipos industriales reales.",
          en: "Passed 71 unit tests, an integration test and tests with real industrial equipment.",
        },
      },
    ],
    github: null,
    deploy: null,
    image: { es: MesTesisLight, en: MesTesisEnLight },
    imageDark: { es: MesTesisDark, en: MesTesisEnDark },
    imageAlt: {
      es: "Diagrama del módulo de borde de un MES, con mi parte resaltada: la interfaz de comunicación con equipos Modbus TCP, PROFINET y MQTT, y el monitoreo de alarmas y eventos",
      en: "Diagram of the edge module of an MES, with my part highlighted: the communication interface for Modbus TCP, PROFINET and MQTT equipment, and alarm and event monitoring",
    },
  },
]
