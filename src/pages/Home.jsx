import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import CTASection from '../components/CTASection';
import { SERVICES, WHY_CHOOSE_US, WHATSAPP_LINK } from '../constants';

const featuredProjects = [
  { src: '/images/project-frameless-garage-door.jpg', alt: 'Frameless Automated Glass Garage Door', label: 'Garage Doors' },
  { src: '/images/project-shower-clear-glass.jpg', alt: 'Clear Glass Shower Cubicle', label: 'Shower Cubicles' },
  { src: '/images/project-roller-shutter-close.jpg', alt: 'Roller Shutter Garage Doors', label: 'Roller Shutters' },
  { src: '/images/project-aframe-scaffolding.jpg', alt: 'A-Frame Glass & Steel Structure', label: 'Glass Fabrication' },
  { src: '/images/project-modern-home-exterior.jpg', alt: 'Modern Residential Home', label: 'Residential' },
  { src: '/images/project-village-mall.jpg', alt: 'The Village Mall Commercial Project', label: 'Commercial' },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/project-modern-home-windows.jpg"
            alt="Matopo Africa Construction - Modern home with aluminium windows"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/75 to-[#111111]/40"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#22A652]/20 backdrop-blur-sm border border-[#22A652]/30 rounded-full px-4 py-1.5 mb-6">
              <Star size={14} className="text-[#22A652]" />
              <span className="text-[#22A652] text-sm font-medium">Trusted Construction & Aluminium Specialists</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white/90 tracking-tight mb-2">
              MATOPO AFRICA <span className="text-[#22A652]">CONSTRUCTION</span>
            </h2>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
              Professional Construction & Aluminium Solutions{' '}
              <span className="text-[#22A652]">You Can Trust</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
              We build quality homes, commercial structures, aluminium windows, doors, pergolas, garage doors, shower cubicles and more.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#22A652] text-white px-8 py-4 rounded-xl font-semibold text-base hover:bg-[#1b8a43] transition-all duration-200 hover:shadow-[0_8px_30px_rgba(34,166,82,0.3)] group"
              >
                Get a Quote on WhatsApp
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold text-base hover:bg-white/10 hover:border-white/50 transition-all duration-200 backdrop-blur-sm"
              >
                View Our Services
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-white/10">
              {['Quality Workmanship', 'On-Time Delivery', 'Free Quotations'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#22A652]" />
                  <span className="text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Strip */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
            <div>
              <span className="text-[#22A652] text-sm font-semibold tracking-wider uppercase">Our Recent Work</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111111]">Featured Projects</h2>
            </div>
            <Link to="/projects" className="inline-flex items-center gap-2 text-[#22A652] font-semibold hover:underline group text-sm">
              View All Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredProjects.map((project, index) => (
              <Link to="/projects" key={index} className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <img src={project.src} alt={project.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-[#6CCB7A] text-xs font-semibold uppercase tracking-wider">{project.label}</span>
                  <p className="text-white font-medium text-sm mt-0.5">{project.alt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="What We Do"
            title="Our Core Services"
            description="From residential construction to bespoke aluminium and glass fabrication, we deliver comprehensive building solutions across Zimbabwe."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} variant="compact" />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[#22A652] font-semibold hover:underline group"
            >
              View All Services
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                subtitle="Why Choose Us"
                title="Built on Trust, Quality & Reliability"
                description="We take pride in delivering exceptional construction and fabrication services that exceed our clients' expectations."
              />
              <div className="space-y-5 mt-8">
                {WHY_CHOOSE_US.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#22A652] rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 size={18} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#111111] mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-md">
                  <img src="/images/project-frameless-garage-door.jpg" alt="Frameless automated garage door" className="w-full h-48 object-cover" loading="lazy" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-md">
                  <img src="/images/project-shower-clear-glass.jpg" alt="Clear glass shower cubicle" className="w-full h-64 object-cover" loading="lazy" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-md">
                  <img src="/images/project-roller-shutter-close.jpg" alt="Roller shutter garage doors" className="w-full h-64 object-cover" loading="lazy" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-md">
                  <img src="/images/project-aframe-glass.jpg" alt="A-frame glass structure" className="w-full h-48 object-cover" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/project-aframe-workers.jpg" alt="Construction team at work" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#111111]/85"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '100+', label: 'Projects Completed' },
              { number: '8+', label: 'Services Offered' },
              { number: '10+', label: 'Years Experience' },
              { number: '100%', label: 'Client Commitment' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-5xl font-extrabold text-[#22A652] mb-2">{stat.number}</div>
                <div className="text-gray-300 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  );
}
