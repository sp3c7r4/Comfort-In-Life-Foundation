import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import clif from "./../../assets/logo.png"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/blog', label: 'Blog' },
    { path: '/contact', label: 'Contact Us' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-lg' : ''
      }`}
      style={{ backgroundColor: '#13362e' }}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            {/* <div className="flex items-center justify-center w-12 h-12 rounded-full bg-teal">
              <span className="text-white font-heading font-bold text-xl">C</span>
            </div>
            <span className="text-white font-heading font-bold text-xl md:text-2xl">
              Comfort in Light
            </span> */}
            <div className="bg-white rounded-lg p-1 shadow flex items-center">
              <img src={clif} alt="Comfort in Light Logo" className="h-12 w-auto object-contain" />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-white font-medium transition-colors duration-300 ${
                  location.pathname === link.path ? 'text-gold' : ''
                } hover:text-gold`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-0.5"
                    style={{ backgroundColor: '#b79458' }}
                  />
                )}
                <span
                  className="absolute -bottom-1 left-0 right-0 h-0.5 scale-x-0 transition-transform duration-300 origin-left hover:scale-x-100"
                  style={{ backgroundColor: '#47a5af' }}
                />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-white font-medium transition-colors duration-300 ${
                    location.pathname === link.path ? 'text-gold' : ''
                  } hover:text-gold`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

