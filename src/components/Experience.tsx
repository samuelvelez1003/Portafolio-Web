import AnimatedSection from "./AnimatedSection"

const experience = [
  {
    role: "Técnico en Sistemas",
    company: "Carnes Santacruz",
    period: "10 meses",
    description:
      "Soporte a equipos de cómputo, mantenimiento preventivo y correctivo, compra e instalación de equipos y cámaras de seguridad."
  },
  {
    role: "Técnico en Mantenimiento de Equipos de Cómputo",
    company: "Gobernación de Risaralda",
    period: "Prácticas",
    description:
      "Soporte técnico a usuarios, mantenimiento de hardware y apoyo en infraestructura tecnológica."
  },
  {
    role: "Asesor Call Center",
    company: "Abai Group",
    period: "10 meses",
    description:
      "Atención al cliente y retención para Movistar México, manejo de objeciones y cumplimiento de indicadores."
  },
  {
    role: "Asesor Call Center",
    company: "Be Call",
    period: "5 meses",
    description:
      "Ventas y atención al cliente, gestión de llamadas y cumplimiento de metas comerciales."
  }
]

const Experience = () => {
  return (
    <AnimatedSection>
      <section className="py-28">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-12">
            Experiencia Laboral
          </h2>

          <div className="relative border-l border-gray-800 pl-8 space-y-10">
            {experience.map((item, index) => (
              <div key={index} className="relative">

                <span className="absolute -left-[9px] top-2 w-4 h-4
                                bg-blue-500 rounded-full" />

                <div className="bg-gray-950/80 border border-gray-800
                                rounded-xl p-6 shadow-lg">

                  <div className="flex flex-col md:flex-row
                                  md:justify-between md:items-center">
                    <h3 className="font-semibold text-lg">
                      {item.role}
                    </h3>

                    <span className="text-sm text-gray-500">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-gray-400 mt-1">
                    {item.company}
                  </p>

                  <p className="text-gray-400 mt-4 leading-relaxed">
                    {item.description}
                  </p>

                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
    </AnimatedSection>
  )
}

export default Experience
