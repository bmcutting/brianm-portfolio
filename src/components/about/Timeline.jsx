import { TimeLineList } from "./TimeLineList"

export const Timeline = () => {
  return (
    <div className="dark:bg-gray-800 bg-violet-50 p-9 rounded-2xl">
      <ol className="relative border-s-2 border-gray-200 dark:border-gray-700">
        <TimeLineList
          title={"🎓 Formación académica"}
          description={
            "Ingeniero en Automática por la CUJAE (La Habana), con una tesis sobre software industrial."
          }
        />
        <TimeLineList
          title={"💼 Experiencia profesional"}
          description={
            "Frontend en DealerNode, backend con .NET y prácticas en software industrial en EMSI Farma Tech."
          }
        />
        <TimeLineList
          title={"🧠 Backend"}
          description={"API REST con .NET (C#) y PostgreSQL, y arquitecturas limpias."}
        />
        <TimeLineList
          title={"🎨 Frontend"}
          description={"Interfaces con React, TypeScript y Tailwind CSS."}
        />
      </ol>
    </div>
  )
}
