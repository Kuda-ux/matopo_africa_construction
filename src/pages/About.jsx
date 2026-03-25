import { CheckCircle2, Target, Eye, Heart } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';

export default function About() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/project-team-door-install.jpg" alt="Our team at work" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#111111]/80"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <span className="text-[#22A652] text-sm font-bold tracking-widest uppercase">Matopo Africa Construction</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 mt-2">About Us</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Learn more about Matopo Africa Construction and our commitment to quality.
          </p>
        </div>
      </section>

      {/* Company Description */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-[#22A652] text-sm font-semibold tracking-wider uppercase mb-3">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] mb-6">
                A Trusted Name in Zimbabwean Construction
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Matopo Africa Construction is a trusted Zimbabwean construction and aluminium fabrication company committed to delivering quality workmanship for residential and commercial clients. We specialize in modern aluminium and glass solutions, including windows, doors, garage doors, pergolas, and shower cubicles, while also offering reliable building services for homes and commercial properties.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                With years of experience in the construction industry, we have built a reputation for excellence, reliability, and professional finishing. Our team of skilled craftsmen and project managers work together to ensure every project is delivered on time, within budget, and to the highest standards.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['Quality Materials', 'Expert Craftsmen', 'Timely Delivery', 'Competitive Pricing'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#22A652] shrink-0" />
                    <span className="text-[#111111] font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#22A652]/10 rounded-2xl z-0"></div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#22A652]/5 rounded-2xl z-0"></div>
                <div className="relative grid grid-cols-2 gap-3">
                  <div className="space-y-3">
                    <img src="/images/project-modern-home-windows.jpg" alt="Modern home construction" className="w-full h-48 object-cover rounded-2xl shadow-md" />
                    <img src="/images/project-aframe-scaffolding.jpg" alt="A-frame glass construction" className="w-full h-56 object-cover rounded-2xl shadow-md" />
                  </div>
                  <div className="space-y-3 pt-6">
                    <img src="/images/project-village-mall.jpg" alt="Commercial construction" className="w-full h-56 object-cover rounded-2xl shadow-md" />
                    <img src="/images/project-door-installation.jpg" alt="Aluminium installation team" className="w-full h-48 object-cover rounded-2xl shadow-md" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Foundation"
            title="Mission, Vision & Values"
            description="We are driven by a clear purpose and strong values that guide everything we do."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                description: 'To deliver exceptional construction and aluminium fabrication services that exceed expectations, building lasting structures and relationships with every project we undertake.',
              },
              {
                icon: Eye,
                title: 'Our Vision',
                description: 'To be Zimbabwe\'s most trusted construction and aluminium solutions provider, recognized for quality craftsmanship, innovative designs, and unwavering commitment to client satisfaction.',
              },
              {
                icon: Heart,
                title: 'Our Values',
                description: 'Quality workmanship, integrity in every project, reliability and on-time delivery, customer satisfaction, and continuous improvement in all our construction and fabrication processes.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-[#22A652]/20 text-center"
              >
                <div className="w-16 h-16 bg-[#22A652]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon size={28} className="text-[#22A652]" />
                </div>
                <h3 className="text-xl font-bold text-[#111111] mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Difference"
            title="What Sets Us Apart"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Experienced Team', desc: 'Our team brings years of hands-on construction and fabrication experience to every project.' },
              { title: 'Modern Solutions', desc: 'We use modern materials and techniques to deliver contemporary aluminium and glass solutions.' },
              { title: 'End-to-End Service', desc: 'From design consultation to installation, we handle every aspect of your project.' },
              { title: 'Custom Fabrication', desc: 'Every project is unique. We provide tailored solutions to meet your specific requirements.' },
              { title: 'Quality Assurance', desc: 'We maintain strict quality controls throughout every stage of construction and fabrication.' },
              { title: 'Client-Focused', desc: 'Your satisfaction drives our work. We communicate openly and deliver on our promises.' },
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 p-6 rounded-xl hover:bg-[#F5F5F5] transition-colors duration-200">
                <div className="w-10 h-10 bg-[#22A652] rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#111111] mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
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
