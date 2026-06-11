'use client'

import { useState, useEffect } from 'react'

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById('about-trigger')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '50+', label: 'Projects Completed' },
    { number: '25+', label: 'Years Experience' },
    { number: '100%', label: 'Satisfaction Rate' },
  ]

  return (
    <section id="about" className="py-16 md:py-24 bg-gray-50">
      <div id="about-trigger" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-6 transition-smooth ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ color: 'var(--grk-primary)' }}
          >
            About GRK Prime Realty
          </h2>
          <p
            className={`text-lg text-gray-600 max-w-2xl mx-auto transition-smooth ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: isVisible ? '0.1s' : '0s' }}
          >
            With over two decades of expertise in the real estate industry, we deliver excellence through innovation,
            integrity, and customer-centric solutions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center p-6 rounded-lg bg-white shadow-sm transition-smooth ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{
                animationDelay: isVisible ? `${0.1 + index * 0.1}s` : '0s',
              }}
            >
              <div
                className="text-3xl md:text-4xl font-bold mb-2"
                style={{ color: 'var(--grk-accent)' }}
              >
                {stat.number}
              </div>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: '🏗️',
              title: 'Premium Quality',
              description: 'Every project is built with the highest standards of construction and design excellence.',
            },
            {
              icon: '💡',
              title: 'Innovation',
              description: 'We combine modern architecture with sustainable practices for future-ready homes.',
            },
            {
              icon: '🤝',
              title: 'Customer Focus',
              description: 'Your satisfaction is our priority. We maintain transparency and integrity throughout.',
            },
          ].map((feature, index) => (
            <div
              key={index}
              className={`p-8 rounded-xl bg-white shadow-md hover:shadow-lg transition-smooth ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{
                animationDelay: isVisible ? `${0.2 + index * 0.1}s` : '0s',
                borderTop: `4px solid var(--grk-accent)`,
              }}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--grk-primary)' }}>
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
