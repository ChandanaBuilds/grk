'use client'

import Image from 'next/image'

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(135deg, var(--grk-primary) 0%, var(--grk-primary-light) 100%)',
      }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-10"
          style={{ backgroundColor: 'var(--grk-accent)' }}
        />
        <div
          className="absolute bottom-20 left-10 w-96 h-96 rounded-full opacity-5"
          style={{ backgroundColor: 'var(--grk-accent)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up text-white">
            <div
              className="inline-block px-4 py-2 rounded-full mb-6 text-sm font-semibold"
              style={{
                backgroundColor: 'rgba(212, 175, 55, 0.2)',
                color: 'var(--grk-accent)',
                border: '1px solid var(--grk-accent)',
              }}
            >
              Welcome to Excellence
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Your Dream Home Awaits
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-100 leading-relaxed">
              Discover premium villas, luxurious flats, and innovative ventures crafted with excellence. Experience the perfect blend of luxury, comfort, and investment potential.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
            <button
              className="px-8 py-4 rounded-lg font-bold text-lg transition-smooth hover:opacity-90"
              style={{
                backgroundColor: 'var(--grk-accent)',
                color: 'var(--grk-primary)',
              }}
            >
              Explore Projects
            </button>
              <button
                className="px-8 py-4 rounded-lg font-bold text-lg border-2 transition-smooth text-white hover:bg-opacity-10 hover:bg-grk-accent"
                style={{
                  borderColor: 'var(--grk-accent)',
                  color: 'white',
                }}
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="animate-slide-in-left">
            <div
              className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl"
              style={{
                boxShadow: '0 25px 50px rgba(212, 175, 55, 0.2)',
              }}
            >
              <Image
                src="/hero-image.png"
                alt="Premium Villa"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-pulse">
          <div className="flex flex-col items-center gap-2">
            <p className="text-white text-sm font-medium">Scroll to explore</p>
            <svg className="w-5 h-5 text-grk-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
