import SectionHeading from '../../components/ui/SectionHeading'
import VenueCard from '../../components/venues/VenueCard'
import venues from '../../data/venues'

export default function EventsPreview() {
  const featured = venues.filter((venue) => venue.featured)

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Events & Banquets"
          title="Venues for every celebration"
          description="From grand weddings to corporate conferences, our versatile venues are ready to host your most important occasions."
        />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((venue) => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="/events"
            className="text-sm font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900"
          >
            Explore all venues
          </a>
        </div>
      </div>
    </section>
  )
}
