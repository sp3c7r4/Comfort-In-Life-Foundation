import { Link } from 'react-router-dom'
import { Phone, Mail, Linkedin, Facebook, Twitter, Instagram, ArrowUpRight, Heart, MapPin } from 'lucide-react'
import clif from "./../../assets/logo.png"

const Footer = () => {
  return (
    <footer className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #13362e 0%, #0a1f1a 100%)' }}>
      {/* Top accent line */}
      <div className="h-[2px]" style={{ background: 'linear-gradient(90deg, #b79458, #47a5af, #b79458)' }} />

      {/* Decorative pattern */}
      <div className="absolute inset-0 overlay-pattern opacity-5" />

      <div className="container-custom relative z-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center space-x-3 mb-5 group">
              <div className="bg-white rounded-xl p-1.5 shadow-md group-hover:shadow-gold-glow transition-all duration-300">
                <img src={clif} alt="Comfort in Light Logo" className="h-9 w-auto object-contain" />
              </div>
              <div>
                <span className="text-white font-heading font-bold text-lg leading-tight block">
                  Comfort in Light
                </span>
                <span className="text-xs tracking-widest uppercase" style={{ color: '#b79458' }}>
                  Foundation
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed max-w-xs">
              Empowering women, youths, and vulnerable individuals to overcome poverty, ignorance, and injustices.
            </p>
            <p className="text-sm italic mb-6" style={{ color: '#47a5af' }}>...empowering lives</p>
            {/* Social Links */}
            <div className="flex space-x-3">
              {[
                { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
                { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
                { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
                { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-gold hover:bg-gold/20 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-heading font-semibold text-sm tracking-wider uppercase mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/blog', label: 'Blog' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-gold text-sm transition-all duration-300 inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-heading font-semibold text-sm tracking-wider uppercase mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone size={14} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Call Us</p>
                  <a href="tel:08028461579" className="text-gray-300 hover:text-gold text-sm transition-colors">
                    08028461579
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-lg bg-teal/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail size={14} className="text-teal" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Email Us</p>
                  <a href="mailto:comfortinlight1@gmail.com" className="text-gray-300 hover:text-gold text-sm transition-colors break-all">
                    comfortinlight1@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={14} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Visit Us</p>
                  <p className="text-gray-300 text-sm">Lagos, Nigeria</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-heading font-semibold text-sm tracking-wider uppercase mb-5">
              Newsletter
            </h3>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Stay updated with our latest news, events, and stories of impact.
            </p>
            <form className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/30 transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl text-white text-sm font-semibold transition-all duration-300 hover:shadow-gold-glow hover:scale-[1.02]"
                style={{ background: 'linear-gradient(135deg, #b79458, #d4b06a)' }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="container-custom py-5">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <p className="text-gray-500 text-xs">
              &copy; {new Date().getFullYear()} Comfort in Light Foundation. All rights reserved.
            </p>
            <div className="flex items-center space-x-1 text-xs text-gray-500">
              <span>Made with</span>
              <Heart size={12} className="text-gold" fill="#b79458" />
              <span>for the community</span>
            </div>
            <div className="flex space-x-6 text-xs">
              <a href="#" className="text-gray-500 hover:text-gold transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-gold transition-colors">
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

