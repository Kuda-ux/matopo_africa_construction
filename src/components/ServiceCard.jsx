import { Home, Building2, LayoutGrid, DoorOpen, Warehouse, Fence, ShowerHead, Glasses } from 'lucide-react';

const iconMap = {
  Home,
  Building2,
  LayoutGrid,
  DoorOpen,
  Warehouse,
  Fence,
  ShowerHead,
  Glasses,
};

export default function ServiceCard({ service, variant = 'default' }) {
  const IconComponent = iconMap[service.icon] || Home;

  if (variant === 'compact') {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-[#22A652]/20 group text-center">
        <div className="w-14 h-14 bg-[#22A652]/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#22A652] transition-colors duration-300">
          <IconComponent size={24} className="text-[#22A652] group-hover:text-white transition-colors duration-300" />
        </div>
        <h3 className="text-base font-semibold text-[#111111] mb-2">{service.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{service.description}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-[#22A652]/30 group hover:-translate-y-1">
      <div className="w-16 h-16 bg-[#22A652]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#22A652] transition-colors duration-300">
        <IconComponent size={28} className="text-[#22A652] group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="text-xl font-bold text-[#111111] mb-3">{service.title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
    </div>
  );
}
