import EdgeComputing from "../../assets/images/edgeComputing.webp"
import Car from "../../assets/images/car.webp"
import Programming from "../../assets/images/programming.webp"

export const projects = [
  {
    title: "DeviceChannel — Interfaz multiprotocolo",
    description:
      "Componente reutilizable en C# para integrar en sistemas grandes: dispositivos Modbus TCP y MQTT tras un único contrato.",
    details:
      "Componente pequeño y reutilizable, pensado para integrarse en proyectos más grandes, que nace de mi experiencia desarrollando la capa edge de un MES. Es además la implementación de referencia de mi artículo «Una interfaz de software para protocolos industriales». Quien consume los datos programa contra IDeviceChannel y recibe siempre un Reading con el mismo tipo de valor, sin saber qué protocolo hay debajo; añadir un protocolo nuevo es implementar la interfaz una vez más, sin tocar los canales existentes. Incluye canales Modbus TCP (NModbus) y MQTT (MQTTnet), errores modelados con Result en lugar de excepciones, configuración de la instalación desde JSON, un esclavo Modbus en memoria para probar sin hardware y una demo de una habitación de hospital con cinco dispositivos repartidos entre ambos protocolos. Stack: C#, .NET 9, NModbus, MQTTnet.",
    github: "https://github.com/bmcutting/multi-protocol-device-interface",
    deploy: null,
    image: Programming,
  },
  {
    title: "DealerNode — ERP automotriz",
    description:
      "Desarrollo frontend de features end-to-end sobre un ERP automotriz en React 19 y TypeScript.",
    details:
      "Aplicación ERP para concesionarios (DealerNode) que reúne en una sola aplicación procesos que antes se gestionaban en hojas de Excel. Desarrollo features completas, como el módulo de calendario de pagos, además de formularios, tablas con filtrado y paginación, modales y flujos multipaso. La integración con las APIs REST se realiza mediante servicios HTTP tipados y un patrón Mapper para la conversión DTO → dominio. Stack: React 19, TypeScript, Vite, Tailwind CSS 4, React Router 7 y Axios.",
    github: null,
    deploy: "https://www.dealernode.net/",
    image: Car,
  },
  {
    title: "Interfaz IIoT",
    description:
      "Proyecto en .NET/C# basado en microservicios para la integración de dispositivos industriales mediante múltiples protocolos.",
    details:
      "Proyecto desarrollado en .NET con una arquitectura de microservicios orientada a la Computación al Borde (Edge Computing). Implementa una interfaz IIoT que permite comunicarse con distintos dispositivos industriales y fuentes de datos, independientemente del protocolo utilizado (Modbus TCP/RTU, PROFINET, S7 y MQTT). La solución abstrae la lógica de negocio de cada protocolo mediante servicios independientes, promoviendo escalabilidad, bajo acoplamiento y fácil mantenimiento. Incluye monitoreo y procesamiento de alarmas y eventos.",
    github: null,
    deploy: null,
    image: EdgeComputing,
  },
]
