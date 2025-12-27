import AnimatedSection from "./AnimatedSection"

const skills = {
  "Soporte & Infraestructura": [
    "Soporte Técnico Nivel 1",
    "Mantenimiento de Equipos",
    "Instalación de CCTV",
    "Redes y Cableado",
    "Backups y Recuperación"
  ],
  "Sistemas": [
    "Windows",
    "Office 365",
    "Gestión de usuarios"
  ],
  "Desarrollo": [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "Python (básico)",
    "Node.js (básico)"
  ],
  "Habilidades Blandas": [
    "Atención al Cliente",
    "Trabajo en equipo",
    "Comunicación efectiva",
    "Resolución de problemas"
  ]
}

const Skills = () => {
  return (
    <AnimatedSection>
      <section id="skills" className="py-28">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-12">
            Habilidades
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="bg-gray-950/80 border border-gray-800
                           rounded-xl p-6 shadow-lg"
              >
                <h3 className="font-semibold text-lg mb-4 text-blue-400">
                  {category}
                </h3>

                <ul className="space-y-2 text-gray-300">
                  {items.map(skill => (
                    <li
                      key={skill}
                      className="flex items-center gap-2"
                    >
                      <span className="text-blue-400">•</span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </section>
    </AnimatedSection>
  )
}

export default Skills
