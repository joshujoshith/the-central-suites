import PageHeader from '../components/ui/PageHeader'
import PackageCard from '../components/PackageCard'
import packages from '../data/packages'

const headerImage =
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=80'

export default function Packages() {
  return (
    <>
      <PageHeader
        title="Event Packages"
        subtitle="Flexible packages tailored to weddings, corporate events and private celebrations."
        image={headerImage}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {packages.map((pkg, index) => (
              <PackageCard key={pkg.id} pkg={pkg} featured={index === 1} />
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-2xl rounded-xl border border-brand-100 bg-brand-50 p-6 text-center">
            <h3 className="font-serif text-xl font-semibold text-brand-900">
              Need a custom package?
            </h3>
            <p className="mt-2 text-sm text-brand-600">
              Our events team will craft a package around your exact requirements and budget.
            </p>
            <div className="mt-4">
              <a
                href="/contact"
                className="text-sm font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900"
              >
                Contact us to plan your event
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
