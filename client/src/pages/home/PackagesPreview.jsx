import SectionHeading from '../../components/ui/SectionHeading'
import PackageCard from '../../components/PackageCard'
import packages from '../../data/packages'

export default function PackagesPreview() {
  return (
    <section className="bg-brand-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Event Packages"
          title="Choose the perfect package"
          description="Flexible packages to suit weddings, corporate events and private celebrations — tailored by our events team."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {packages.map((pkg, index) => (
            <PackageCard key={pkg.id} pkg={pkg} featured={index === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
