import { useMemo, useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import RoomCard from '../components/rooms/RoomCard'
import rooms from '../data/rooms'
import cn from '../utils/cn'

const categories = ['All', ...new Set(rooms.map((room) => room.category))]

const headerImage =
  'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=80'

export default function Rooms() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredRooms = useMemo(() => {
    if (activeCategory === 'All') return rooms
    return rooms.filter((room) => room.category === activeCategory)
  }, [activeCategory])

  return (
    <>
      <PageHeader
        title="Rooms & Suites"
        subtitle="Choose the perfect room for a comfortable and memorable stay."
        image={headerImage}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category filter */}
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

          {/* Rooms grid */}
          {filteredRooms.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredRooms.map((room) => (
                <RoomCard key={room.id} room={room} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center text-brand-500">
              <p>No rooms found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
