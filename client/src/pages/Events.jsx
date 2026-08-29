import { useMemo, useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import VenueCard from '../components/venues/VenueCard'
import venues from '../data/venues'
import cn from '../utils/cn'

// Unique categories across all venues.
const categories = ['All', ...new Set(venues.flatMap((v) => v.eventTypes))]

const headerImage =
  'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80'

export default function Events() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredVenues = useMemo(() => {
    if (activeCategory === 'All') return venues
    return venues.filter((venue) => venue.eventTypes.includes(activeCategory))
  }, [activeCategory])

  return (
    <>
      <PageHeader
        title="Events & Banquets"
        subtitle="Host your special occasion in venues designed to impress."
        image={headerImage}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Event type filter */}
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'rounded-full px-5 py-2 text-sm font-semibold transition',
                  activeCategory === category
                    ? 'bg-brand-800 text-white'
                    : 'bg-brand-50 text-brand-700 hover:bg-brand-100'
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredVenues.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredVenues.map((venue) => (
                <VenueCard key={venue.id} venue={venue} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center text-brand-500">
              <p>No venues found for this event type.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
