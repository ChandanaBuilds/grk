import Image from 'next/image'

interface ProjectCardProps {
  title: string
  category: string
  description: string
  image: string
  features: string[]
  index: number
}

export function ProjectCard({ title, category, description, image, features, index }: ProjectCardProps) {
  return (
    <div
      className="group rounded-xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-smoothest cursor-pointer animate-fade-in-up"
      style={{
        animationDelay: `${index * 0.1}s`,
      }}
    >
      {/* Image Container */}
      <div className="relative h-64 md:h-80 overflow-hidden bg-gray-200">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-smoothest"
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smoothest flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0, 31, 63, 0.8)' }}
        >
          <button
            className="px-6 py-3 rounded-lg font-bold transition-smooth"
            style={{
              backgroundColor: 'var(--grk-accent)',
              color: 'var(--grk-primary)',
            }}
          >
            View Details
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div
          className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3"
          style={{
            backgroundColor: 'rgba(212, 175, 55, 0.1)',
            color: 'var(--grk-accent)',
          }}
        >
          {category}
        </div>

        <h3
          className="text-xl md:text-2xl font-bold mb-2"
          style={{ color: 'var(--grk-primary)' }}
        >
          {title}
        </h3>

        <p className="text-gray-600 text-sm md:text-base mb-4 line-clamp-2">{description}</p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-6">
          {features.map((feature, i) => (
            <span
              key={i}
              className="text-xs px-2 py-1 rounded-md font-medium"
              style={{
                backgroundColor: 'var(--grk-border)',
                color: 'var(--grk-text-light)',
              }}
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div
          className="pt-4 border-t flex items-center justify-between"
          style={{ borderColor: 'var(--grk-border)' }}
        >
          <span className="text-sm font-semibold grk-accent">Learn More →</span>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center transition-smooth group-hover:scale-110"
            style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
          >
            <svg className="w-5 h-5 grk-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
