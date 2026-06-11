'use client'

import { useState } from 'react'
import { ProjectCard } from './ProjectCard'

const projects = [
  {
    title: 'Luxury Villa Complex',
    category: 'Villas',
    description: 'Exclusive 3 & 4 BHK independent villas with premium amenities and lush green spaces.',
    image: '/project-villa.png',
    features: ['3-4 BHK', 'Private Pool', 'Smart Home'],
  },
  {
    title: 'Modern Flats Development',
    category: 'Flats',
    description: '2 & 3 BHK spacious apartments with world-class facilities and excellent connectivity.',
    image: '/project-flats.png',
    features: ['2-3 BHK', 'Gym', 'Community Hall'],
  },
  {
    title: 'Innovation Hub Venture',
    category: 'Ventures',
    description: 'Mixed-use development combining residential and commercial spaces for modern living.',
    image: '/project-venture.png',
    features: ['Mixed-Use', 'Retail Space', 'Parking'],
  },
  {
    title: 'HMDA Certified Project',
    category: 'HMDA',
    description: 'HMDA-approved residential complex with all regulatory compliance and certifications.',
    image: '/project-hmda.png',
    features: ['HMDA Certified', 'Eco-Friendly', 'Safe Community'],
  },
  {
    title: 'Premium Apartments',
    category: 'Flats',
    description: 'Ultra-modern apartments with premium finishes and exclusive lifestyle amenities.',
    image: '/project-premium.png',
    features: ['Luxury Finishes', 'Concierge', 'Terrace'],
  },
  {
    title: 'Wellness Villas',
    category: 'Villas',
    description: 'Health-conscious villa community with spa, yoga center, and wellness facilities.',
    image: '/project-wellness.png',
    features: ['Wellness Center', 'Yoga Studio', 'Spa'],
  },
]

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Villas', 'Flats', 'Ventures', 'HMDA']

  const filteredProjects =
    selectedCategory === 'All' ? projects : projects.filter((p) => p.category === selectedCategory)

  return (
    <section id="projects" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ color: 'var(--grk-primary)' }}
          >
            Our Showcase Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our diverse portfolio of premium properties across different categories.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-smooth ${
                selectedCategory === category
                  ? 'text-white'
                  : 'text-grk-primary border-2'
              }`}
              style={
                selectedCategory === category
                  ? {
                      backgroundColor: 'var(--grk-primary)',
                      color: 'white',
                    }
                  : {
                      borderColor: 'var(--grk-primary)',
                      color: 'var(--grk-primary)',
                    }
              }
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button
            className="px-8 py-4 rounded-lg font-bold text-lg transition-smooth text-white hover:opacity-90"
            style={{
              backgroundColor: 'var(--grk-primary)',
            }}
          >
            View All Projects
          </button>
        </div>
      </div>
    </section>
  )
}
