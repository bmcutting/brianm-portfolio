import DealerNode from "../../assets/images/dealernode.webp"
import DeviceChannelLight from "../../assets/images/deviceChannel-light.webp"
import DeviceChannelDark from "../../assets/images/deviceChannel-dark.webp"
import MesTesisLight from "../../assets/images/mesTesis-light.webp"
import MesTesisDark from "../../assets/images/mesTesis-dark.webp"

interface ProjectDetail {
  label: string
  text?: string
  items?: string[]
}

export interface Project {
  title: string
  subtitle: string
  stack: string[]
  description: string
  details: ProjectDetail[]
  github: string | null
  deploy: string | null
  article?: string
  image: string
  imageDark?: string
  imageAlt?: string
}

export const projects: Project[] = [
  {
    title: "DeviceChannel",
    subtitle: "Interfaz multiprotocolo",
    stack: ["C#", ".NET 9", "NModbus", "MQTTnet"],
    article:
      "https://dev.to/bmcutting/una-interfaz-de-software-para-protocolos-industriales-15g9",
    description:
      "Componente abierto en C# que puedes integrar en tu aplicación para centralizar los datos de dispositivos con distintos protocolos. Ya funciona con Modbus TCP y MQTT, y sigue en desarrollo.",
    details: [
      {
        label: "Qué resuelve",
        text: "Cada protocolo entrega los datos a su manera. Con DeviceChannel, tu aplicación los recibe siempre en el mismo formato, sin saber qué protocolo hay debajo.",
      },
      {
        label: "Cómo funciona",
        text: "Tu código usa un único contrato, IDeviceChannel. Para añadir un protocolo, se implementa esa interfaz sin tocar los canales que ya existen.",
      },
      {
        label: "Qué incluye",
        items: [
          "Canales para Modbus TCP y MQTT.",
          "Configuración de los dispositivos desde un archivo JSON.",
          "Errores previstos devueltos como resultado, sin excepciones.",
          "Un dispositivo Modbus simulado para probar sin hardware.",
          "Una demo: una habitación de hospital con cinco dispositivos.",
        ],
      },
      {
        label: "Origen",
        text: "Nace de mi experiencia con la capa de borde de un MES y acompaña a mi artículo sobre protocolos industriales.",
      },
    ],
    github: "https://github.com/bmcutting/multi-protocol-device-interface",
    deploy: null,
    image: DeviceChannelLight,
    imageDark: DeviceChannelDark,
    imageAlt:
      "Diagrama: tu aplicación usa IDeviceChannel y, por debajo, se conectan Modbus TCP, MQTT o cualquier otro protocolo que añadas",
  },
  {
    title: "DealerNode",
    subtitle: "ERP para concesionarios",
    stack: ["React 19", "TypeScript", "Tailwind CSS 4"],
    description:
      "ERP que reúne en una sola aplicación lo que los concesionarios llevaban en hojas de Excel. Desarrollo funcionalidades completas del frontend con React y TypeScript.",
    details: [
      {
        label: "Problema",
        text: "Los concesionarios gestionaban los pagos de sus clientes y otros procesos en hojas de Excel.",
      },
      {
        label: "Mi parte",
        items: [
          "CRM: mensajería con los clientes en tiempo real (WebSocket), con historial y archivos adjuntos.",
          "Calendario de cobros: vistas de mes, semana y día, cambio de fechas arrastrando y exportación a Excel y PDF.",
          "Pagos: gestión de enlaces de pago y reembolsos.",
          "Histórico de inventario: qué coches había en cualquier fecha y qué ha cambiado desde entonces.",
        ],
      },
      {
        label: "Resultado",
        text: "La plataforma está en producción y la usan entre 10 y 20 concesionarios. Mi trabajo incluye más de 100 archivos de pruebas automatizadas.",
      },
    ],
    github: null,
    deploy: "https://www.dealernode.net/",
    image: DealerNode,
    imageAlt: "Pantalla de inicio de DealerNode con datos de ejemplo",
  },
  {
    title: "Comunicación y alarmas para un MES",
    subtitle: "Tesis de grado",
    stack: [".NET", "C#", "Modbus TCP", "PROFINET", "MQTT"],
    description:
      "Módulo en .NET, desarrollado en EMSI Farma, que conecta un sistema de fabricación con equipos industriales y registra sus alarmas y eventos de auditoría.",
    details: [
      {
        label: "Problema",
        text: "En una planta, cada equipo usa un protocolo distinto y avisa de sus alarmas a su manera. El MES necesitaba tratarlos a todos igual.",
      },
      {
        label: "Mi parte",
        items: [
          "Interfaz común para comunicarse con los equipos por Modbus TCP, MQTT y PROFINET con PLC Siemens S7.",
          "Sistema que detecta y registra alarmas y eventos de auditoría, preparado para añadir nuevos métodos de detección.",
        ],
      },
      {
        label: "Resultado",
        text: "Superó 71 pruebas unitarias, una prueba de integración y pruebas con equipos industriales reales.",
      },
    ],
    github: null,
    deploy: null,
    image: MesTesisLight,
    imageDark: MesTesisDark,
    imageAlt:
      "Diagrama del módulo de borde de un MES, con mi parte resaltada: la interfaz de comunicación con equipos Modbus TCP, PROFINET y MQTT, y el monitoreo de alarmas y eventos",
  },
]
