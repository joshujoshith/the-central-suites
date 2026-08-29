import { Link } from 'react-router-dom'
import { Hotel, Phone, Mail, MapPin, Camera, Share2, AtSign } from 'lucide-react'

const footerLinks = {
  Explore: [
    { to: '/rooms', label: 'Rooms & Suites' },
    { to: '/events', label: 'Events & Banquets' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/packages', label: 'Event Packages' },
  ],
  Company: [
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
    { to: '/login', label: 'Customer Login' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-brand-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <Hotel className="h-7 w-7 text-brand-300" />
              <span className="font-serif text-xl font-semibold text-white">
                The Central Suites
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-brand-400">
              A premium hotel and event venue. Stay in comfort, celebrate in
              style, and experience hospitality at its finest.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#" aria-label="Facebook" className="text-brand-400 transition hover:text-white">
                <Camera className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Instagram" className="text-brand-400 transition hover:text-white">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Twitter" className="text-brand-400 transition hover:text-white">
                <AtSign className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">{title}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-brand-400 transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-brand-400">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>123 Central Avenue, City Centre</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+91 12345 67890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a href="mailto:reservations@centralsuites.com" className="transition hover:text-white">
                  reservations@centralsuites.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-brand-800 pt-6 text-center text-sm text-brand-500">
          <p>© {new Date().getFullYear()} The Central Suites. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
