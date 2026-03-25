import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import CTASection from '../components/CTASection';
import { SERVICES, WHATSAPP_LINK } from '../constants';
import { ArrowRight } from 'lucide-react';

export default function Services() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/project-large-sliding-doors.jpg" alt="Aluminium sliding doors installation" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#111111]/80"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <span className="text-[#22A652] text-sm font-bold tracking-widest uppercase">Matopo Africa Construction</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 mt-2">Our Services</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Comprehensive construction and aluminium fabrication solutions for residential and commercial clients across Zimbabwe.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="What We Offer"
            title="Construction & Fabrication Services"
            description="From building homes and commercial properties to crafting modern aluminium and glass solutions — we have you covered."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="How We Work"
            title="Our Simple Process"
            description="We make it easy to get started on your construction or fabrication project."
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', description: 'Get in touch with us to discuss your project requirements and vision.' },
              { step: '02', title: 'Quotation', description: 'We provide a detailed, transparent quotation based on your specifications.' },
              { step: '03', title: 'Execution', description: 'Our skilled team gets to work, keeping you updated throughout the process.' },
              { step: '04', title: 'Delivery', description: 'We deliver a finished project that meets the highest quality standards.' },
            ].map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 bg-[#22A652] rounded-2xl flex items-center justify-center mx-auto mb-5 text-white font-bold text-lg">
                  {item.step}
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-[#22A652]/20"></div>
                )}
                <h3 className="text-lg font-bold text-[#111111] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mb-4">
            Need a Specific Service?
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Every project is unique. Contact us to discuss your specific requirements and get a tailored quotation.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#22A652] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#1b8a43] transition-all duration-200 hover:shadow-lg group"
          >
            Request a Free Quote
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  );
}
