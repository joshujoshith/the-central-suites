// Mock room data for Phase 2 of the public website.
// NOTE: In later phases this data will come from the database
// (server/models/Room.js) and be managed via the admin dashboard.
// These placeholders let the hotel replace them without touching code.

const rooms = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    category: 'Deluxe',
    description:
      'A comfortable retreat with elegant finishes, a plush king bed and city views. Perfect for business travellers and couples.',
    capacity: 2,
    bedType: 'King Bed',
    size: '28 sqm',
    price: 4500,
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Smart TV',
      'Mini Bar',
      'Daily Housekeeping',
      'In-room Safe',
    ],
    available: true,
    featured: true,
  },
  {
    id: 'executive-room',
    name: 'Executive Room',
    category: 'Executive',
    description:
      'Additional space and upgraded amenities with a dedicated work desk and premium bathroom fittings for the modern professional.',
    capacity: 2,
    bedType: 'Queen Bed',
    size: '36 sqm',
    price: 6800,
    images: [
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Smart TV',
      'Espresso Machine',
      'Work Desk',
      'Complimentary Breakfast',
    ],
    available: true,
    featured: true,
  },
  {
    id: 'premium-suite',
    name: 'Premium Suite',
    category: 'Suite',
    description:
      'A spacious suite with a separate living area, panoramic views and personalised service. Ideal for extended stays and special occasions.',
    capacity: 4,
    bedType: 'King Bed + Sofa Bed',
    size: '58 sqm',
    price: 11500,
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: [
      'Private Lounge Area',
      'City Views',
      'Bathtub',
      'Free Wi-Fi',
      'Air Conditioning',
      '24/7 Room Service',
    ],
    available: true,
    featured: false,
  },
  {
    id: 'family-suite',
    name: 'Family Suite',
    category: 'Suite',
    description:
      'Two adjoining rooms with flexible bedding, designed to comfortably host families while keeping everyone together.',
    capacity: 5,
    bedType: '2 King Beds',
    size: '72 sqm',
    price: 14500,
    images: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: [
      'Two Adjoining Rooms',
      'Kids Welcome Kit',
      'Free Wi-Fi',
      'Air Conditioning',
      'Smart TV',
      'Kitchenette',
    ],
    available: true,
    featured: true,
  },
]

export default rooms
