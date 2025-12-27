import AnimatedSection from "./AnimatedSection"

const education = [
  {
    title: "Tecnólogo en Desarrollo de Software",
    institution: "CIAF",
    year: "2025"
  },
  {
    title: "Técnico Profesional en Desarrollo de Software",
    institution: "CIAF",
    year: "2024"
  },
  {
    title: "Técnico en Mantenimiento de Equipos de Cómputo",
    institution: "SENA",
    year: "2018"
  },
  {
    title: "Bachiller Académico",
    institution: "Colegio Byron Gaviria",
    year: "2016"
  }
]

const Education = () => {
  return (
    <AnimatedSection>
      <section className="py-28 bg-gray-900/40">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-12">
            Educación
          </h2>

          <div className="relative border-l border-gray-800 pl-8 space-y-10">
            {education.map((item, index) => (
              <div key={index} className="relative">

                <span className="absolute -left-[9px] top-1.5 w-4 h-4
                                bg-blue-500 rounded-full" />

                <div className="bg-gray-950/80 border border-gray-800
                                rounded-xl p-6 shadow-lg">
                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 mt-1">
                    {item.institution}
                  </p>

                  <span className="text-sm text-gray-500">
                    {item.year}
                  </span>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
    </AnimatedSection>
  )
}

export default Education
