import DealerNode from "../../assets/images/dealernode.webp"
import DeviceChannelLight from "../../assets/images/deviceChannel-light.webp"
import DeviceChannelDark from "../../assets/images/deviceChannel-dark.webp"
import MesTesisLight from "../../assets/images/mesTesis-light.webp"
import MesTesisDark from "../../assets/images/mesTesis-dark.webp"

export const projects = [
  {
    title: "DeviceChannel",
    subtitle: "Interfaz multiprotocolo",
    stack: ["C#", ".NET 9", "NModbus", "MQTTnet"],
    article:
      "https://dev.to/bmcutting/una-interfaz-de-software-para-protocolos-industriales-15g9",
    description:
      "Componente abierto en C# que puedes integrar en tu aplicación para centralizar los datos de dispositivos con distintos protocolos. Ya funciona con Modbus TCP y MQTT, y sigue en desarrollo.",
    details:
      "Componente pequeño y reutilizable, pensado para integrarse en proyectos más grandes, que nace de mi experiencia desarrollando la capa edge de un MES. Es además la implementación de referencia de mi artículo «Una interfaz de software para protocolos industriales». Quien consume los datos programa contra IDeviceChannel y recibe siempre un Reading con el mismo tipo de valor, sin saber qué protocolo hay debajo; añadir un protocolo nuevo es implementar la interfaz una vez más, sin tocar los canales existentes. Incluye canales Modbus TCP (NModbus) y MQTT (MQTTnet), errores modelados con Result en lugar de excepciones, configuración de la instalación desde JSON, un esclavo Modbus en memoria para probar sin hardware y una demo de una habitación de hospital con cinco dispositivos repartidos entre ambos protocolos. Stack: C#, .NET 9, NModbus, MQTTnet.",
    github: "https://github.com/bmcutting/multi-protocol-device-interface",
    deploy: null,
    image: DeviceChannelLight,
    imageDark: DeviceChannelDark,
    imageAlt:
      "Diagrama: tu aplicación usa IDeviceChannel y, por debajo, se conectan Modbus TCP, MQTT o cualquier otro protocolo que añadas",
  },
  {
    title: "DealerNode",
    subtitle: "ERP automotriz",
    stack: ["React 19", "TypeScript", "Tailwind CSS 4"],
    description:
      "Desarrollo frontend de features end-to-end sobre un ERP automotriz en React 19 y TypeScript.",
    details:
      "Aplicación ERP para concesionarios (DealerNode) que reúne en una sola aplicación procesos que antes se gestionaban en hojas de Excel. Desarrollo features completas, como el módulo de calendario de pagos, además de formularios, tablas con filtrado y paginación, modales y flujos multipaso. La integración con las APIs REST se realiza mediante servicios HTTP tipados y un patrón Mapper para la conversión DTO → dominio. Stack: React 19, TypeScript, Vite, Tailwind CSS 4, React Router 7 y Axios.",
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
        text: "Dentro de un proyecto mayor, desarrollé la interfaz común de comunicación con los equipos (Modbus TCP, MQTT y PROFINET con PLC Siemens S7) y el sistema de monitoreo de alarmas y eventos de auditoría, preparado para añadir nuevos métodos de detección.",
      },
      {
        label: "Resultado",
        text: "Validado con 71 pruebas unitarias, una prueba integradora y pruebas con equipo industrial real.",
      },
      { label: "Stack", text: ".NET, C#, Modbus TCP, PROFINET, MQTT." },
    ],
    github: null,
    deploy: null,
    image: MesTesisLight,
    imageDark: MesTesisDark,
    imageAlt:
      "Diagrama del módulo de borde de un MES, con mi parte resaltada: la interfaz de comunicación con equipos Modbus TCP, PROFINET y MQTT, y el monitoreo de alarmas y eventos",
  },
]
