import SectionHeading from '../../components/ui/SectionHeading'
import RoomCard from '../../components/rooms/RoomCard'
import rooms from '../../data/rooms'

export default function FeaturedRooms() {
  const featured = rooms.filter((room) => room.featured)

  return (
    <section className="bg-brand-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Rooms"
          title="Rooms crafted for comfort"
          description="Each room is thoughtfully designed with premium furnishings and modern essentials for a restful, memorable stay."
        />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="/rooms"
            className="text-sm font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900"
          >
            View all rooms
          </a>
        </div>
      </div>
    </section>
  )
}
