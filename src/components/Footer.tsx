const Footer = () => {
  return (
    <footer className="mt-32 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row
                        justify-between items-center gap-6">

          {/* Identidad */}
          <div className="text-center md:text-left">
            <h3 className="font-semibold tracking-wide">
              Bryan Samuel Velez
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Tecnólogo en Desarrollo de Software · Técnico en Sistemas
            </p>
          </div>

          {/* Redes */}
          <div className="flex gap-6 text-sm">
            <a
              href="mailto:bs.velez10@gmail.com"
              className="text-gray-400 hover:text-blue-400 transition"
            >
              Email
            </a>

            <a
              href="https://www.linkedin.com/in/bryan-samuel-velez-velasquez-b72a01393/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/samuelvelez1003"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition"
            >
              GitHub
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} Bryan Samuel Velez. Todos los derechos reservados.
        </div>

      </div>
    </footer>
  )
}

export default Footer
