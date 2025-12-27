import AnimatedSection from "./AnimatedSection"

const Profile = () => {
  return (
    <AnimatedSection>
      <section id="about" className="py-28">
        <div className="max-w-6xl mx-auto px-6">

          <div className="bg-gray-950/80 border border-gray-800
                          rounded-xl p-10 shadow-lg">

            <h2 className="text-3xl font-bold mb-6">
              Perfil Profesional
            </h2>

            <p className="max-w-4xl text-gray-400 leading-relaxed text-lg">
              Técnico y tecnólogo en sistemas con experiencia en soporte técnico
              nivel 1, mantenimiento de equipos de cómputo, instalación de
              cámaras de seguridad y redes. Con conocimientos en desarrollo web
              (HTML, CSS, JavaScript, TypeScript y Node.js). Proactivo,
              organizado y orientado a resultados, con interés en continuar
              creciendo profesionalmente en el área de tecnología.
            </p>

          </div>

        </div>
      </section>
    </AnimatedSection>
  )
}

export default Profile
