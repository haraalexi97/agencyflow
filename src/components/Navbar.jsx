import { useEffect, useState } from "react"

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 transition">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">
          AgencyFlow
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-700 dark:text-gray-200 font-medium">
  <li>
    <a href="#home" className="hover:text-blue-600">
      Home
    </a>
  </li>

  <li>
    <a href="#services" className="hover:text-blue-600">
      Services
    </a>
  </li>

  <li>
    <a href="#projects" className="hover:text-blue-600">
      Projects
    </a>
  </li>

  <li>
    <a href="#contact" className="hover:text-blue-600">
      Contact
    </a>
  </li>
</ul>

        {/* Desktop Button */}
        <div className="hidden md:flex items-center gap-4">
            <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-2xl"
            >
                {darkMode ? "☀️" : "🌙"} 
            </button>
            
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
                Get Started
            </button>
        </div>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-4">

          <div ><a href="#home" className="hover:text-blue-600">
            Home
          </a></div>

          <div ><a href="#services" className="hover:text-blue-600">
            Services
          </a></div>

          <div ><a href="#projects" className="hover:text-blue-600">
            Projects
          </a></div>

          <div ><a href="#contact" className="hover:text-blue-600">
            Contact
          </a></div>

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>

        </div>
      )}
    </nav>
  )
}

export default Navbar