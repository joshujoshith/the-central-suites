import { Link } from 'react-router-dom'
import { CalendarDays, Sparkles, Check } from 'lucide-react'
import Button from '../../components/ui/Button'

const heroImage =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=80'

export default function HomeHero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/70 via-brand-950/60 to-brand-950/80" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-28 text-center text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-200">
          Welcome to
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-6xl">
          The Central Suites
        </h1>
        <p className="mt-6 font-serif text-2xl italic text-brand-100 sm:text-3xl">
          "Stay. Celebrate. Experience."
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-brand-100 sm:text-lg">
          Discover a refined world of comfort and celebration — luxurious rooms
          for a perfect stay and stunning venues for life's most memorable moments.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button to="/rooms" size="lg" variant="light">
            Explore Rooms
          </Button>
          <Button to="/events" size="lg" variant="outlineLight">
            Plan an Event
          </Button>
        </div>

        <div className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-brand-100">
          <span className="inline-flex items-center gap-2">
            <Sparkles className="h-4 w-4" /> Luxury Rooms
          </span>
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4" /> Event Venues
          </span>
          <span className="inline-flex items-center gap-2">
            <Check className="h-4 w-4" /> Premium Service
          </span>
        </div>
      </div>
    </section>
  )
}
