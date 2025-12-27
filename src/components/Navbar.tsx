import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

const sections = [
  { id: "about", label: "Sobre mí" },
  { id: "projects", label: "Proyectos" },
  { id: "contact", label: "Contacto" }
]

const Navbar: React.FC = () => {
  const [active, setActive] = useState("")
  const [open, setOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id)
    section?.scrollIntoView({ behavior: "smooth" })
    setOpen(false) // cerrar menú móvil
  }

  useEffect(() => {
    const onScroll = () => {
      sections.forEach(section => {
        const el = document.getElementById(section.id)
        if (!el) return

        const rect = el.getBoundingClientRect()
        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive(section.id)
        }
      })
    }

    window.addEventListener("scroll", onScroll)
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav className="fixed w-full bg-gray-950/80 backdrop-blur border-b border-gray-800 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 h-16">

        {/* Logo */}
        <h1 className="font-semibold tracking-wide">
          Bryan Samuel Vélez
        </h1>

        {/* Desktop menu */}
        <ul className="hidden md:flex gap-8 text-sm">
          {sections.map(section => (
            <li key={section.id}>
              <button
                onClick={() => scrollToSection(section.id)}
                className={`relative transition ${
                  active === section.id
                    ? "text-blue-400"
                    : "text-gray-300 hover:text-blue-400"
                }`}
              >
                {section.label}

                {active === section.id && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-blue-400 rounded-full" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-300 hover:text-blue-400 transition"
          aria-label="Abrir menú"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-gray-950/95 backdrop-blur border-t border-gray-800">
          <ul className="flex flex-col px-6 py-6 gap-6">
            {sections.map(section => (
              <li key={section.id}>
                <button
                  onClick={() => scrollToSection(section.id)}
                  className={`block w-full text-left text-lg ${
                    active === section.id
                      ? "text-blue-400"
                      : "text-gray-300 hover:text-blue-400"
                  }`}
                >
                  {section.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navbar
