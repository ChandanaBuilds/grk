import Link from 'next/link'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white border-t" style={{ borderColor: 'var(--grk-border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-grk-primary flex items-center justify-center">
                <span className="text-white font-bold">GRK</span>
              </div>
              <span className="font-bold text-lg grk-primary">GRK Prime Realty</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Building dreams, creating futures. Your trusted partner in premium real estate since 1998.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: 'var(--grk-primary)' }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {['About Us', 'Projects', 'Services', 'Blog'].map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-gray-600 hover-grk-accent transition-smooth"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Properties */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: 'var(--grk-primary)' }}>
              Properties
            </h4>
            <ul className="space-y-2">
              {['Villas', 'Apartments', 'Ventures', 'HMDA Projects'].map((prop) => (
                <li key={prop}>
                  <Link
                    href="#"
                    className="text-sm text-gray-600 hover-grk-accent transition-smooth"
                  >
                    {prop}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: 'var(--grk-primary)' }}>
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="text-gray-600">
                <span className="font-semibold block mb-1">Address:</span>
                123 Premium Avenue, City Center
              </li>
              <li className="text-gray-600">
                <span className="font-semibold block mb-1">Email:</span>
                <a href="mailto:info@grkprimes.com" className="hover-grk-accent">
                  info@grkprimes.com
                </a>
              </li>
              <li className="text-gray-600">
                <span className="font-semibold block mb-1">Phone:</span>
                <a href="tel:+911234567890" className="hover-grk-accent">
                  +91 (123) 456-7890
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8" style={{ borderColor: 'var(--grk-border)', borderTop: '1px solid var(--grk-border)' }} />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-600">
            &copy; {currentYear} GRK Prime Realty. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex gap-4">
            {[
              { icon: 'f', label: 'Facebook' },
              { icon: 'in', label: 'LinkedIn' },
              { icon: 'ig', label: 'Instagram' },
              { icon: 'tw', label: 'Twitter' },
            ].map((social) => (
              <Link
                key={social.label}
                href="#"
                className="w-8 h-8 rounded-full flex items-center justify-center transition-smooth text-white text-xs font-bold hover:bg-grk-accent hover:text-grk-primary"
                style={{
                  backgroundColor: 'var(--grk-primary)',
                }}
                title={social.label}
              >
                {social.icon}
              </Link>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Service'].map((link) => (
              <Link
                key={link}
                href="#"
                className="text-sm text-gray-600 hover-grk-accent transition-smooth"
              >
                {link}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
