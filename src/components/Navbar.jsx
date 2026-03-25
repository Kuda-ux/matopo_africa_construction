import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { PHONE_PRIMARY, WHATSAPP_LINK } from '../constants';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo + Brand Name */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <img src="/logo.svg" alt="Matopo Africa Construction" className="h-12 w-12 sm:h-14 sm:w-14 object-contain" />
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-extrabold text-[#111111] leading-none tracking-tight">MATOPO AFRICA</span>
              <span className="text-[11px] sm:text-xs font-bold text-[#22A652] leading-none tracking-[0.15em] uppercase mt-0.5">Construction</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 hover:text-[#22A652] relative py-1 ${
                  location.pathname === link.path
                    ? 'text-[#22A652]'
                    : 'text-[#111111]'
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#22A652] rounded-full"></span>
                )}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${PHONE_PRIMARY}`}
              className="flex items-center gap-2 text-sm font-medium text-[#111111] hover:text-[#22A652] transition-colors"
            >
              <Phone size={16} />
              <span className="hidden xl:inline">{PHONE_PRIMARY}</span>
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#22A652] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#1b8a43] transition-all duration-200 hover:shadow-lg"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pb-6 pt-2 space-y-1 bg-white border-t border-gray-100">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? 'bg-[#22A652]/10 text-[#22A652]'
                  : 'text-[#111111] hover:bg-gray-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <a
              href={`tel:${PHONE_PRIMARY}`}
              className="flex items-center justify-center gap-2 px-4 py-3 border border-[#22A652] text-[#22A652] rounded-lg text-sm font-semibold hover:bg-[#22A652]/5 transition-colors"
            >
              <Phone size={16} />
              Call Us
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 bg-[#22A652] text-white rounded-lg text-sm font-semibold hover:bg-[#1b8a43] transition-colors"
            >
              Get a Quote on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
