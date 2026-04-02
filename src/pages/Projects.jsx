import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const projectCategories = ['All', 'Residential', 'Commercial', 'Aluminium & Glass', 'Garage Doors', 'Shower Cubicles', 'A-Frame Structures', 'Roller Shutters'];

const projects = [
  // Residential
  { id: 1, src: '/images/project-modern-home-windows.jpg', title: 'Modern Home with Aluminium Windows', category: 'Residential', description: 'A stunning modern residential home featuring large aluminium windows with stone cladding and paved driveway.' },
  { id: 3, src: '/images/project-modern-home-exterior.jpg', title: 'Modern Home Exterior', category: 'Residential', description: 'Contemporary residential home with aluminium sliding doors, fixed windows, and professional stone cladding finishing.' },
  { id: 6, src: '/images/project-house-construction.jpg', title: 'House Under Construction', category: 'Residential', description: 'Residential construction project with aluminium windows being fitted during the build phase.' },
  { id: 7, src: '/images/project-thatched-home.jpg', title: 'Traditional Thatched Home', category: 'Residential', description: 'A charming brick residential home with thatched roof and aluminium window installations.' },
  { id: 14, src: '/images/project-double-storey.jpg', title: 'Double Storey Construction', category: 'Residential', description: 'A double-storey residential property under construction with aluminium window frames being fitted.' },
  { id: 18, src: '/images/project-completed-house-windows.jpg', title: 'Completed House with Window Fitments', category: 'Residential', description: 'Newly completed residential home with tiled roof and freshly installed aluminium casement and sliding windows throughout.' },
  { id: 22, src: '/images/project-team-door-install.jpg', title: 'Team Installing Aluminium Door', category: 'Residential', description: 'Our professional installation crew fitting an aluminium entrance door on a new residential build.' },
  { id: 23, src: '/images/project-house-corner-view.jpg', title: 'Residential Home Corner View', category: 'Residential', description: 'Completed residential home with tiled roof and aluminium sliding windows — finished to a high standard.' },
  { id: 24, src: '/images/project-house-courtyard.jpg', title: 'Residential Courtyard Build', category: 'Residential', description: 'Residential courtyard area under final finishing with aluminium window installations and tiled roofing.' },

  // Commercial
  { id: 8, src: '/images/project-commercial-shopfront.jpg', title: 'Commercial Shopfront Glass', category: 'Commercial', description: 'Large commercial shopfront with aluminium-framed glass sliding doors for a shopping centre.' },
  { id: 9, src: '/images/project-village-mall.jpg', title: 'The Village Mall', category: 'Commercial', description: 'Complete commercial construction and aluminium shopfront installation for The Village Mall.' },

  // Aluminium & Glass
  { id: 2, src: '/images/project-bay-window.jpg', title: 'Corner Bay Window Installation', category: 'Aluminium & Glass', description: 'Beautiful aluminium corner bay window with stone cladding detail and casement top-hung openers.' },
  { id: 4, src: '/images/project-door-installation.jpg', title: 'Aluminium Door Installation', category: 'Aluminium & Glass', description: 'Our team on-site installing aluminium sliding doors with precision fitting and professional workmanship.' },
  { id: 5, src: '/images/project-sliding-door.jpg', title: 'Residential Sliding Door', category: 'Aluminium & Glass', description: 'Aluminium sliding door installation on a residential property, improving access and natural light.' },
  { id: 15, src: '/images/project-stable-door-install.jpg', title: 'Aluminium Stable Door Installation', category: 'Aluminium & Glass', description: 'Worker installing an aluminium stable door with louvre blades — combining security with ventilation on a residential property.' },
  { id: 16, src: '/images/project-stable-door-newbuild.jpg', title: 'Stable Door on New Build', category: 'Aluminium & Glass', description: 'Brand new aluminium stable door with louvre section fitted on a freshly plastered residential property.' },
  { id: 19, src: '/images/project-large-sliding-doors.jpg', title: 'Large Aluminium Sliding Doors', category: 'Aluminium & Glass', description: 'Floor-to-ceiling aluminium sliding doors with side casement windows on a new residential build — maximising natural light.' },
  { id: 20, src: '/images/project-stable-door-brick.jpg', title: 'Stable Door on Brick Home', category: 'Aluminium & Glass', description: 'Aluminium stable door being installed on a brick residential property with canopy overhead protection.' },
  { id: 21, src: '/images/project-veranda-window-wall.jpg', title: 'Veranda Window Wall', category: 'Aluminium & Glass', description: 'Large aluminium sliding door and window combination installed on a brick veranda — creating a seamless indoor-outdoor flow.' },

  // Frameless Automated Garage Doors
  { id: 25, src: '/images/project-frameless-garage-door.jpg', title: 'Frameless Automated Glass Garage Door', category: 'Garage Doors', description: 'Stunning frameless automated glass garage door installation — sleek, modern design with seamless glass panels providing maximum transparency and curb appeal.' },
  { id: 26, src: '/images/project-frameless-garage-wide.jpg', title: 'Frameless Glass Garage Door Wide View', category: 'Garage Doors', description: 'Wide-angle view of our frameless automated glass garage door — featuring full-width toughened glass panels with automated opening mechanism.' },

  // Shower Cubicles
  { id: 27, src: '/images/project-shower-cubicle-dark.jpg', title: 'Frosted Glass Shower Cubicle', category: 'Shower Cubicles', description: 'Elegant frosted glass shower cubicle with dark aluminium frame installed in a residential bathroom — combining privacy with modern style.' },
  { id: 28, src: '/images/project-shower-cubicle-corner.jpg', title: 'Corner Shower Enclosure', category: 'Shower Cubicles', description: 'Dark-framed frosted glass corner shower enclosure being professionally installed — featuring pivot door and fixed side panel.' },
  { id: 29, src: '/images/project-shower-cubicle-frosted.jpg', title: 'Frosted Glass Corner Shower', category: 'Shower Cubicles', description: 'Completed frosted glass corner shower cubicle with dark aluminium frame and stainless steel handle — sleek and functional.' },
  { id: 30, src: '/images/project-shower-white-frame.jpg', title: 'White Frame Shower Door', category: 'Shower Cubicles', description: 'Frosted glass shower door with white aluminium frame in a modern tiled bathroom — clean lines and a fresh aesthetic.' },
  { id: 31, src: '/images/project-shower-white-full.jpg', title: 'White Frame Shower Enclosure', category: 'Shower Cubicles', description: 'Full-view frosted glass shower enclosure with white aluminium framing and sleek handle — installed in a newly tiled bathroom.' },
  { id: 32, src: '/images/project-shower-clear-glass.jpg', title: 'Clear Glass Shower Cubicle', category: 'Shower Cubicles', description: 'Premium clear glass shower cubicle with aluminium frame installed in a modern bathroom with stone-effect tiles and rainfall showerhead.' },
  { id: 33, src: '/images/project-shower-bathtub.jpg', title: 'Shower Cubicle on Bathtub', category: 'Shower Cubicles', description: 'Frosted glass shower enclosure fitted over a bathtub with white aluminium frame — a practical and elegant bathroom upgrade.' },

  // A-Frame Structures
  { id: 10, src: '/images/project-aframe-glass.jpg', title: 'A-Frame Glass Structure', category: 'A-Frame Structures', description: 'Spectacular A-frame structure with full glass facade — showcasing our glass and aluminium fabrication expertise.' },
  { id: 11, src: '/images/project-aframe-wide.jpg', title: 'A-Frame Wide View', category: 'A-Frame Structures', description: 'Wide-angle view of the A-frame glass and steel structure, a standout architectural project.' },
  { id: 12, src: '/images/project-aframe-scaffolding.jpg', title: 'A-Frame Construction in Progress', category: 'A-Frame Structures', description: 'Our skilled team working on the A-frame structure — demonstrating precision glass and steel work at height.' },
  { id: 13, src: '/images/project-aframe-workers.jpg', title: 'A-Frame Glass Installation', category: 'A-Frame Structures', description: 'Workers installing glass panels on the striking A-frame structure with natural rock foundation.' },

  // Roller Shutters (placed last)
  { id: 34, src: '/images/project-roller-shutter-close.jpg', title: 'Roller Shutter Garage Doors', category: 'Roller Shutters', description: 'Double-bay roller shutter garage doors installed on a brick building — heavy-duty steel construction for security and durability.' },
  { id: 35, src: '/images/project-roller-shutter-wide.jpg', title: 'Roller Shutter Doors Wide View', category: 'Roller Shutters', description: 'Wide-angle view of twin roller shutter doors installed on a residential/commercial property — providing maximum security with smooth automated operation.' },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const selectedProject = selectedIndex !== null ? filteredProjects[selectedIndex] : null;

  const goNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % filteredProjects.length);
  };
  const goPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/project-aframe-scaffolding.jpg" alt="Our construction work" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#111111]/80"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Our Work</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Take a look at some of our recent construction, aluminium, and glass projects.
          </p>
        </div>
      </section>

      {/* Filter & Gallery */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Portfolio"
            title="Featured Projects"
            description="Browse through our completed projects spanning construction, aluminium fabrication, and glass solutions."
          />

          {/* Category Filter */}
          <div className="flex gap-2.5 mb-12 overflow-x-auto pb-2 scrollbar-hide sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setSelectedIndex(null); }}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-[#22A652] text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-[#22A652]/10 hover:text-[#22A652] border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                onClick={() => setSelectedIndex(index)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <img
                  src={project.src}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent group-hover:from-black/80 transition-all duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-[#6CCB7A] text-xs font-semibold uppercase tracking-wider">{project.category}</span>
                  <h3 className="text-white font-bold text-lg mt-1">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No projects found in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          {/* Navigation arrows */}
          <button onClick={goPrev} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10">
            <ChevronLeft size={24} />
          </button>
          <button onClick={goNext} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10">
            <ChevronRight size={24} />
          </button>

          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedProject.src}
                alt={selectedProject.title}
                className="w-full aspect-video object-cover"
              />
              <button
                onClick={() => setSelectedIndex(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-white text-xs font-medium">{selectedIndex + 1} / {filteredProjects.length}</span>
              </div>
            </div>
            <div className="p-6">
              <span className="text-[#22A652] text-xs font-semibold uppercase tracking-wider">{selectedProject.category}</span>
              <h3 className="text-xl font-bold text-[#111111] mt-1 mb-3">{selectedProject.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{selectedProject.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <CTASection />
    </>
  );
}
