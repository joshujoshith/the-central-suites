// Mock event packages for Phase 2.
// NOTE: In later phases these come from the database (Package model)
// and are editable by the admin.

const packages = [
  {
    id: 'basic-package',
    name: 'Basic Package',
    description:
      'An elegant and simple setup for intimate gatherings with the essentials covered.',
    price: 40000,
    includes: [
      'Venue access (up to 4 hours)',
      'Theatre-style seating',
      'Basic decoration',
      'Welcome drinks',
      'Event manager on-site',
    ],
  },
  {
    id: 'premium-package',
    name: 'Premium Package',
    description:
      'A refined full-service experience with décor, catering and audio for a memorable celebration.',
    price: 90000,
    includes: [
      'Venue access (up to 8 hours)',
      'Premium floral decoration',
      'Multi-cuisine catering',
      'Professional audio system',
      'Dedicated event team',
      'Valet parking',
    ],
  },
  {
    id: 'corporate-package',
    name: 'Corporate Package',
    description:
      'Productivity-focused setup for conferences, seminars and corporate events with full AV support.',
    price: 65000,
    includes: [
      'Conference hall (full day)',
      'Projector & presentation screen',
      'High-speed audio system',
      'Refreshments & lunch',
      'Flip charts & stationery',
    ],
  },
]

export default packages
