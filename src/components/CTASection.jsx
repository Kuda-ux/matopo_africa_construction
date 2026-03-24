import { ArrowRight, Phone } from 'lucide-react';
import { WHATSAPP_LINK, PHONE_PRIMARY } from '../constants';

export default function CTASection() {
  return (
    <section className="bg-[#22A652] py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready to Start Your Project?
        </h2>
        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
          Contact us today for a free quotation. Whether it's construction, aluminium windows, doors, or any fabrication work — we're here to help.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#22A652] px-8 py-4 rounded-lg font-semibold text-base hover:bg-gray-50 transition-all duration-200 hover:shadow-lg group"
          >
            Get a Quote on WhatsApp
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href={`tel:${PHONE_PRIMARY}`}
            className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-base hover:bg-white/10 transition-all duration-200"
          >
            <Phone size={18} />
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  );
}
