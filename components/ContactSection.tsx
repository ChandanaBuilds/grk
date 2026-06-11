'use client'

import { useState, useEffect } from 'react'

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById('contact-trigger')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: '📍',
      title: 'Address',
      details: ['123 Premium Avenue', 'City Center, State 500001'],
    },
    {
      icon: '📞',
      title: 'Phone',
      details: ['+91 (123) 456-7890', '+91 (123) 456-7891'],
    },
    {
      icon: '✉️',
      title: 'Email',
      details: ['info@grkprimes.com', 'sales@grkprimes.com'],
    },
    {
      icon: '⏰',
      title: 'Hours',
      details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 4:00 PM'],
    },
  ]

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div id="contact-trigger" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-6 transition-smooth ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ color: 'var(--grk-primary)' }}
          >
            Get In Touch
          </h2>
          <p
            className={`text-lg text-gray-600 max-w-2xl mx-auto transition-smooth ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: isVisible ? '0.1s' : '0s' }}
          >
            Have a question? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg bg-gray-50 text-center transition-smooth ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{
                animationDelay: isVisible ? `${0.1 + index * 0.1}s` : '0s',
              }}
            >
              <div className="text-4xl mb-3">{info.icon}</div>
              <h3
                className="font-bold mb-2"
                style={{ color: 'var(--grk-primary)' }}
              >
                {info.title}
              </h3>
              {info.details.map((detail, i) => (
                <p key={i} className="text-sm text-gray-600">
                  {detail}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Contact Form & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div
            className={`transition-smooth ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: isVisible ? '0.2s' : '0s' }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--grk-primary)' }}>
                  Full Name
                </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-smooth focus:border-grk-accent"
                    style={{
                      borderColor: 'var(--grk-border)',
                    }}
                    placeholder="John Doe"
                  />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--grk-primary)' }}>
                    Email
                  </label>
                    <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-smooth focus:border-grk-accent"
                    style={{ borderColor: 'var(--grk-border)' }}
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--grk-primary)' }}>
                    Phone
                  </label>
                    <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-smooth focus:border-grk-accent"
                    style={{ borderColor: 'var(--grk-border)' }}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--grk-primary)' }}>
                  Subject
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-smooth focus:border-grk-accent"
                  style={{ borderColor: 'var(--grk-border)' }}
                >
                  <option value="">Select a subject</option>
                  <option value="inquiry">General Inquiry</option>
                  <option value="villa">Villa Inquiry</option>
                  <option value="flat">Flat Inquiry</option>
                  <option value="venture">Venture Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--grk-primary)' }}>
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-smooth resize-none focus:border-grk-accent"
                  style={{ borderColor: 'var(--grk-border)' }}
                  placeholder="Tell us about your requirements..."
                />
              </div>

                <button
                type="submit"
                className="w-full px-6 py-3 rounded-lg font-bold text-white transition-smooth hover:opacity-90"
                style={{
                  backgroundColor: 'var(--grk-primary)',
                }}
              >
                {submitted ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Map */}
          <div
            className={`transition-smooth ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: isVisible ? '0.3s' : '0s' }}
          >
            <div className="rounded-lg overflow-hidden h-96 lg:h-full min-h-96 bg-gray-200">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.3661826697767!2d78.47636!3d17.36052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93c6cef12345%3A0x1234567890abcdef!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1234567890"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
