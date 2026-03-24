export default function SectionHeading({ subtitle, title, description, light = false }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12">
      {subtitle && (
        <span className="inline-block text-[#22A652] text-sm font-semibold tracking-wider uppercase mb-3">
          {subtitle}
        </span>
      )}
      <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${light ? 'text-white' : 'text-[#111111]'}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-base leading-relaxed ${light ? 'text-gray-300' : 'text-gray-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
