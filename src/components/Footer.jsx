import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { PHONE_PRIMARY, PHONE_2, PHONE_3, EMAIL, ADDRESS, COMPANY_NAME, WHATSAPP_LINK } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img src="/logo.svg" alt={COMPANY_NAME} className="h-14 w-14 object-contain bg-white rounded-lg p-1" />
              <div>
                <span className="text-lg font-extrabold leading-none tracking-tight block">MATOPO AFRICA</span>
                <span className="text-xs font-bold text-[#22A652] leading-none tracking-[0.15em] uppercase mt-1 block">Construction</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A trusted Zimbabwean construction and aluminium fabrication company delivering quality workmanship for residential and commercial clients.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-semibold mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Our Services', path: '/services' },
                { name: 'Projects', path: '/projects' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 text-sm hover:text-[#22A652] transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base font-semibold mb-5">Our Services</h3>
            <ul className="space-y-3">
              {[
                'Residential Construction',
                'Commercial Construction',
                'Aluminium Windows',
                'Aluminium Doors',
                'Garage Doors',
                'Pergolas',
                'Shower Cubicles',
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-gray-400 text-sm hover:text-[#22A652] transition-colors duration-200"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-semibold mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${PHONE_PRIMARY}`} className="flex items-start gap-3 text-gray-400 text-sm hover:text-[#22A652] transition-colors">
                  <Phone size={16} className="mt-0.5 shrink-0" />
                  <span>{PHONE_PRIMARY}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_2}`} className="flex items-start gap-3 text-gray-400 text-sm hover:text-[#22A652] transition-colors">
                  <Phone size={16} className="mt-0.5 shrink-0" />
                  <span>{PHONE_2}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_3}`} className="flex items-start gap-3 text-gray-400 text-sm hover:text-[#22A652] transition-colors">
                  <Phone size={16} className="mt-0.5 shrink-0" />
                  <span>{PHONE_3}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="flex items-start gap-3 text-gray-400 text-sm hover:text-[#22A652] transition-colors">
                  <Mail size={16} className="mt-0.5 shrink-0" />
                  <span>{EMAIL}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>{ADDRESS}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#22A652] text-xs font-medium hover:underline"
          >
            Request a Free Quotation
          </a>
        </div>
      </div>
    </footer>
  );
}
