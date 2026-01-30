import { Link } from 'react-router-dom'
import { Phone, Mail, Linkedin, Facebook, Twitter, Instagram } from 'lucide-react'

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#13362e' }} className="text-white">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* About Column */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-teal">
                <span className="text-white font-heading font-bold">C</span>
              </div>
              <span className="font-heading font-bold text-lg">Comfort in Light</span>
            </div>
            <p className="text-gray-300 text-sm mb-2">
              Empowering women, youths, and vulnerable individuals to overcome poverty, ignorance, and injustices.
            </p>
            <p className="text-teal text-sm italic">...empowering lives</p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-gold transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-gold transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-300 hover:text-gold transition-colors duration-300">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-gold transition-colors duration-300">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-gold" />
                <a href="tel:08028461579" className="text-gray-300 hover:text-gold transition-colors duration-300">
                  08028461579
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-gold" />
                <a
                  href="mailto:comfortinlight1@gmail.com"
                  className="text-gray-300 hover:text-gold transition-colors duration-300"
                >
                  comfortinlight1@gmail.com
                </a>
              </li>
              <li className="text-gray-300 text-sm mt-4">
                <p className="font-semibold mb-1">Office Hours</p>
                <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
              </li>
            </ul>
          </div>

          {/* Follow Us Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4 mb-6">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-teal flex items-center justify-center hover:bg-gold transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-teal flex items-center justify-center hover:bg-gold transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-teal flex items-center justify-center hover:bg-gold transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-teal flex items-center justify-center hover:bg-gold transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
            <div>
              <p className="text-gray-300 text-sm font-semibold mb-2">Newsletter</p>
              <form className="flex flex-col space-y-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-4 py-2 rounded-lg text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                />
                <button
                  type="submit"
                  className="btn-primary text-sm py-2"
                  style={{ backgroundColor: '#b79458' }}
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-gray-300 text-sm">
              © {new Date().getFullYear()} Comfort in Light Foundation. All rights reserved.
            </p>
            <div className="flex space-x-4 text-sm">
              <a href="#" className="text-gray-300 hover:text-gold transition-colors duration-300">
                Privacy Policy
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="text-gray-300 hover:text-gold transition-colors duration-300">
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

