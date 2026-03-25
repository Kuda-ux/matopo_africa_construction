import { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PHONE_PRIMARY, PHONE_2, PHONE_3, EMAIL, ADDRESS, WHATSAPP_LINK } from '../constants';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `Hello Matopo Africa Construction,%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/263716357726?text=${whatsappMessage}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/project-completed-house-windows.jpg" alt="Completed construction project" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#111111]/80"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <span className="text-[#22A652] text-sm font-bold tracking-widest uppercase">Matopo Africa Construction</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 mt-2">Contact Us</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Need construction or aluminium solutions? Get in touch with us today.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <span className="inline-block text-[#22A652] text-sm font-semibold tracking-wider uppercase mb-3">
                Get In Touch
              </span>
              <h2 className="text-3xl font-bold text-[#111111] mb-6">
                Let's Discuss Your Project
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether you need a new home built, aluminium windows installed, or a custom glass solution, we're ready to help. Reach out to us through any of the channels below.
              </p>

              <div className="space-y-6">
                {/* Phone Numbers */}
                <div>
                  <h3 className="text-sm font-semibold text-[#111111] uppercase tracking-wider mb-3">Phone / WhatsApp</h3>
                  <div className="space-y-3">
                    <a
                      href={`tel:${PHONE_PRIMARY}`}
                      className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 hover:border-[#22A652]/20 group"
                    >
                      <div className="w-10 h-10 bg-[#22A652]/10 rounded-lg flex items-center justify-center group-hover:bg-[#22A652] transition-colors">
                        <Phone size={18} className="text-[#22A652] group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <span className="text-[#111111] font-medium text-sm block">{PHONE_PRIMARY}</span>
                        <span className="text-gray-400 text-xs">Primary / WhatsApp</span>
                      </div>
                    </a>
                    <a
                      href={`tel:${PHONE_2}`}
                      className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 hover:border-[#22A652]/20 group"
                    >
                      <div className="w-10 h-10 bg-[#22A652]/10 rounded-lg flex items-center justify-center group-hover:bg-[#22A652] transition-colors">
                        <Phone size={18} className="text-[#22A652] group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <span className="text-[#111111] font-medium text-sm block">{PHONE_2}</span>
                        <span className="text-gray-400 text-xs">Alternative</span>
                      </div>
                    </a>
                    <a
                      href={`tel:${PHONE_3}`}
                      className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 hover:border-[#22A652]/20 group"
                    >
                      <div className="w-10 h-10 bg-[#22A652]/10 rounded-lg flex items-center justify-center group-hover:bg-[#22A652] transition-colors">
                        <Phone size={18} className="text-[#22A652] group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <span className="text-[#111111] font-medium text-sm block">{PHONE_3}</span>
                        <span className="text-gray-400 text-xs">Alternative</span>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Email */}
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 hover:border-[#22A652]/20 group"
                >
                  <div className="w-10 h-10 bg-[#22A652]/10 rounded-lg flex items-center justify-center group-hover:bg-[#22A652] transition-colors">
                    <Mail size={18} className="text-[#22A652] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <span className="text-[#111111] font-medium text-sm block">{EMAIL}</span>
                    <span className="text-gray-400 text-xs">Email Us</span>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="w-10 h-10 bg-[#22A652]/10 rounded-lg flex items-center justify-center">
                    <MapPin size={18} className="text-[#22A652]" />
                  </div>
                  <div>
                    <span className="text-[#111111] font-medium text-sm block">{ADDRESS}</span>
                    <span className="text-gray-400 text-xs">Physical Address</span>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full p-4 bg-[#25D366] text-white rounded-xl font-semibold hover:bg-[#1fb855] transition-all duration-200 hover:shadow-lg"
                >
                  <MessageCircle size={20} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-sm border border-gray-100">
                <h3 className="text-2xl font-bold text-[#111111] mb-2">Send Us a Message</h3>
                <p className="text-gray-500 text-sm mb-8">
                  Fill in the form below and we'll get back to you as soon as possible.
                </p>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-[#22A652]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send size={24} className="text-[#22A652]" />
                    </div>
                    <h4 className="text-xl font-bold text-[#111111] mb-2">Message Sent!</h4>
                    <p className="text-gray-600 text-sm">
                      Your message has been forwarded to our WhatsApp. We'll respond shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-[#111111] mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-[#111111] text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#22A652]/20 focus:border-[#22A652] transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-[#111111] mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-[#111111] text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#22A652]/20 focus:border-[#22A652] transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-[#111111] mb-2">
                        Your Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project or requirements..."
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-[#111111] text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#22A652]/20 focus:border-[#22A652] transition-all duration-200 resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-[#22A652] text-white px-8 py-4 rounded-xl font-semibold text-base hover:bg-[#1b8a43] transition-all duration-200 hover:shadow-lg group"
                    >
                      <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                      Send Message via WhatsApp
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Location"
            title="Find Us"
            description="Visit us at our office in Bindura, Zimbabwe."
          />
          <div className="bg-[#F5F5F5] rounded-2xl overflow-hidden h-80 flex items-center justify-center border border-gray-200">
            <div className="text-center">
              <MapPin size={48} className="text-[#22A652] mx-auto mb-4" />
              <h3 className="text-lg font-bold text-[#111111] mb-1">927 Claverhill South</h3>
              <p className="text-gray-600">Bindura, Zimbabwe</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
