import AnimatedSection from "./AnimatedSection"

const Contact = () => {
  return (
    <AnimatedSection>
      <section id="contact" className="py-28">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-4">
            Contacto
          </h2>

          <p className="text-gray-400 mb-10 max-w-2xl">
            ¿Tienes una vacante, proyecto o necesitas apoyo técnico?
            Estoy disponible para oportunidades en soporte TI,
            desarrollo frontend o infraestructura.
          </p>

          <div className="grid md:grid-cols-2 gap-10">

            {/* Información */}
            <div className="bg-gray-950/80 border border-gray-800 rounded-xl p-8 shadow-lg">
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-center gap-3">
                </li>

                <li className="flex items-center gap-3">
                  <span className="text-blue-400">📧</span>
                  <a
                    href="mailto:bs.velez10@gmail.com"
                    className="hover:text-blue-400 transition"
                  >
                    bs.velez10@gmail.com
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <span className="text-blue-400">📍</span>
                  <span>Pereira, Colombia</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="flex flex-col justify-center">
              <a
                href="mailto:bs.velez10@gmail.com"
                className="inline-flex items-center justify-center
                           px-8 py-4 bg-blue-600 rounded-lg
                           font-medium text-white
                           hover:bg-blue-700 hover:scale-105
                           transition-all"
              >
                Escríbeme
              </a>

              <p className="mt-4 text-sm text-gray-500 text-center">
                Respondo en menos de 24 horas
              </p>
            </div>

          </div>
        </div>
      </section>
    </AnimatedSection>
  )
}

export default Contact
