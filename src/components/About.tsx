import AnimatedSection from "./AnimatedSection"

const About = () => {
  return (
    <AnimatedSection>
      <section id="about" className="py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">

            {/* Texto */}
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Sobre mí
              </h2>

              <p className="text-gray-400 leading-relaxed mb-4">
                Soy <span className="text-white font-medium">
                Bryan Samuel Velez</span>, tecnólogo en desarrollo de software
                y técnico en sistemas, con experiencia en soporte técnico,
                mantenimiento de equipos de cómputo, instalación de CCTV
                y desarrollo web frontend.
              </p>

              <p className="text-gray-400 leading-relaxed">
                Me caracterizo por ser una persona responsable, organizada
                y orientada a la solución de problemas, con interés en
                continuar creciendo profesionalmente en el área de
                tecnología e infraestructura TI.
              </p>
            </div>

            {/* Tarjeta */}
            <div className="bg-gray-950/80 border border-gray-800 rounded-xl p-8 shadow-lg">
              <ul className="space-y-4 text-sm text-gray-300">
                <li>📍 Pereira, Colombia</li>
                <li>💼 Tecnólogo en Desarrollo de Software</li>
                <li>🖥️ Técnico en Sistemas</li>
                <li>🔐 CCTV & Soporte TI</li>
                <li>⚙️ React · TypeScript · Node</li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </AnimatedSection>
  )
}

export default About
