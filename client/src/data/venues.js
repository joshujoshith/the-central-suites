// Mock event venue / banquet hall data for Phase 2.
// NOTE: In later phases this comes from the database (Venue model)
// and is managed through the admin dashboard.

const venues = [
  {
    id: 'grand-ballroom',
    name: 'The Grand Ballroom',
    category: 'Wedding / Reception',
    capacity: 500,
    description:
      'Our signature ballroom with soaring ceilings, crystal chandeliers and a grand entrance — perfect for weddings and large celebrations.',
    facilities: [
      'Dance Floor',
      'Stage & Sound System',
      'Crystal Chandeliers',
      'Valet Parking',
      'Bridal Suite',
    ],
    startingPrice: 80000,
    location: 'Ground Floor, Main Wing',
    eventTypes: ['Wedding', 'Reception', 'Anniversary'],
    images: [
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80',
    ],
    available: true,
    featured: true,
  },
  {
    id: 'conference-hall',
    name: 'Executive Conference Hall',
    category: 'Corporate Event',
    capacity: 150,
    description:
      'A fully equipped conference hall with modern AV, flexible theatre seating and high-speed connectivity for seminars and meetings.',
    facilities: [
      'Projector & Screen',
      'High-speed Wi-Fi',
      'Conference Microphones',
      'Catering Options',
      'Breakout Rooms',
    ],
    startingPrice: 35000,
    location: 'Level 2, Business Wing',
    eventTypes: ['Conference', 'Corporate Event', 'Seminar', 'Workshop'],
    images: [
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80',
    ],
    available: true,
    featured: true,
  },
  {
    id: 'garden-pavilion',
    name: 'Garden Pavilion',
    category: 'Birthday / Party',
    capacity: 300,
    description:
      'An open-air pavilion set within lush landscaped gardens — ideal for daytime parties, birthdays and outdoor celebrations.',
    facilities: [
      'Outdoor Lighting',
      'Lawn Area',
      'Tent Options',
      'Barbecue Setup',
      'Valet Parking',
    ],
    startingPrice: 50000,
    location: 'Courtyard, East Wing',
    eventTypes: ['Birthday', 'Party', 'Social Gathering'],
    images: [
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
    ],
    available: true,
    featured: false,
  },
]

export default venues
