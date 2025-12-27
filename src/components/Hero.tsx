import { motion } from "framer-motion"

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      
      {/* Fondo decorativo */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px]
                        bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px]
                        bg-cyan-400/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        className="max-w-6xl mx-auto px-6"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Bryan Samuel Velez Velasquez
        </h1>

        <p className="mt-4 text-xl font-medium
                       bg-gradient-to-r from-blue-400 to-cyan-400
                       bg-clip-text text-transparent">
          Tecnólogo en Desarrollo de Software · Técnico en Sistemas
        </p>

        <p className="mt-6 max-w-2xl text-gray-400 leading-relaxed">
          Técnico y tecnólogo en sistemas con experiencia en soporte técnico,
          mantenimiento preventivo y correctivo, instalación de CCTV,
          redes e infraestructura y desarrollo web frontend.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#contact"
            className="px-8 py-4 bg-blue-600 rounded-lg
                       font-medium text-white
                       hover:bg-blue-700 hover:scale-105
                       transition-all"
          >
            Contáctame
          </a>

          <a
            href="#about"
            className="px-8 py-4 border border-gray-700 rounded-lg
                       text-gray-300 hover:text-blue-400
                       hover:border-blue-400 transition"
          >
            Ver perfil
          </a>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
