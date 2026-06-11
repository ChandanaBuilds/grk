'use client'

import { useState, useEffect } from 'react'

const amenities = [
  { icon: '🏊', title: 'Swimming Pool', description: 'Olympic-sized pools with professional maintenance' },
  { icon: '🏋️', title: 'Fitness Center', description: 'Fully equipped gym with modern equipment' },
  { icon: '🎾', title: 'Sports Courts', description: 'Multiple courts for tennis, badminton & basketball' },
  { icon: '🌳', title: 'Green Spaces', description: 'Landscaped gardens and parks for relaxation' },
  { icon: '🍽️', title: 'Community Hall', description: 'Multi-purpose event spaces for celebrations' },
  { icon: '🎮', title: 'Kids Zone', description: 'Safe play areas with recreational activities' },
  { icon: '🛡️', title: '24/7 Security', description: 'CCTV surveillance and trained security personnel' },
  { icon: '🚗', title: 'Parking', description: 'Dedicated parking with EV charging stations' },
  { icon: '🧘', title: 'Yoga Studio', description: 'Dedicated space for wellness activities' },
  { icon: '📚', title: 'Library', description: 'Quiet reading space with vast collection' },
  { icon: '☕', title: 'Cafe', description: 'In-house cafe with quality refreshments' },
  { icon: '📞', title: 'Concierge', description: '24/7 concierge service for residents' },
]

export function AmenitiesSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById('amenities-trigger')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="amenities" className="py-16 md:py-24 bg-gray-50">
      <div id="amenities-trigger" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-6 transition-smooth ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ color: 'var(--grk-primary)' }}
          >
            World-Class Amenities
          </h2>
          <p
            className={`text-lg text-gray-600 max-w-2xl mx-auto transition-smooth ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: isVisible ? '0.1s' : '0s' }}
          >
            Experience luxurious living with our comprehensive range of amenities designed for your wellness and
            lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {amenities.map((amenity, index) => (
            <div
              key={index}
              className={`p-6 md:p-8 rounded-xl bg-white shadow-md hover:shadow-lg transition-smoothest group ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{
                animationDelay: isVisible ? `${0.05 + index * 0.05}s` : '0s',
              }}
            >
              <div
                className="text-5xl md:text-6xl mb-4 group-hover:scale-110 transition-smoothest inline-block"
              >
                {amenity.icon}
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: 'var(--grk-primary)' }}
              >
                {amenity.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{amenity.description}</p>
              <div
                className="mt-4 w-12 h-1 rounded-full transition-smoothest group-hover:w-16"
                style={{ backgroundColor: 'var(--grk-accent)' }}
              />
            </div>
          ))}
        </div>

        {/* Highlight Section */}
        <div
          className={`mt-16 p-8 md:p-12 rounded-2xl text-white transition-smooth ${
            isVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{
            backgroundColor: 'var(--grk-primary)',
            animationDelay: isVisible ? '0.3s' : '0s',
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2" style={{ color: 'var(--grk-accent)' }}>
                50+
              </div>
              <p className="text-lg">Premium Amenities</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2" style={{ color: 'var(--grk-accent)' }}>
                24/7
              </div>
              <p className="text-lg">Maintenance & Support</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2" style={{ color: 'var(--grk-accent)' }}>
                100%
              </div>
              <p className="text-lg">Member Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
