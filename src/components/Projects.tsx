import AnimatedSection from "./AnimatedSection"

const projects = [
  {
    title: "RutaYa – Frontend",
    type: "Frontend",
    description:
      "Aplicación web que sirve como interfaz del proyecto RutaYa. Construida con React y estilos modernos. Desplegada en Vercel para uso en producción.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/samuelvelez1003/RutaYa-Frontend",
    demo: "https://ruta-ya-frontend.vercel.app"
  },
    {
    title: "E&R Family Fashion Boutique",
    type: "Frontend",
    description:
      "Prototipo de tienda en línea para boutique de moda familiar. Desarrollado con React y Tailwind CSS, enfocado en experiencia de usuario y diseño responsivo.",
    tech: ["React", "JavaScript"],
    github: "https://github.com/samuelvelez1003/E-RFamilyFashionBoutique",
    demo: "https://e-r-family-fashion-boutique-mocha.vercel.app/"
  },
  {
    title: "RutaYa – Backend",
    type: "Backend",
    description:
      "API backend desarrollada con FastAPI en Python, para gestionar lógica de rutas y datos de la aplicación RutaYa.",
    tech: ["Python", "FastAPI", "MongoDB (local)"],
    github: "https://github.com/samuelvelez1003/RutaYa-Backend"
  }
]

const Projects = () => {
  return (
    <AnimatedSection>
      <section id="projects" className="py-28 bg-gray-900/40">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-4">
            Proyectos
          </h2>

          <p className="text-gray-400 mb-12 max-w-2xl">
            Algunos proyectos reales que he creado y publicado en GitHub.
            Incluyen frontend y backend, demostrando capacidad para
            construir aplicaciones completas.
          </p>

          <div className="grid md:grid-cols-2 gap-8">

            {projects.map((project, index) => (
              <div
                key={index}
                className="glass rounded-xl p-8 shadow-lg hover:glow smooth"
              >
                <span className="text-sm text-blue-400 font-medium">
                  {project.type}
                </span>

                <h3 className="text-xl font-semibold mt-2">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-4">
                  {project.description}
                </p>

                {/* Tecnologías */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech.map(tech => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1
                                 border border-gray-700 rounded-full
                                 text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-6 flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-400 hover:text-blue-500 transition"
                  >
                    Ver en GitHub
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-400 hover:text-blue-500 transition"
                    >
                      Ver demo
                    </a>
                  )}
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>
    </AnimatedSection>
  )
}

export default Projects
