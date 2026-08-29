import SectionHeading from '../../components/ui/SectionHeading'
import Button from '../../components/ui/Button'
import galleryImages from '../../data/gallery'

export default function GalleryPreview() {
  const preview = galleryImages.slice(0, 6)

  return (
    <section className="bg-brand-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="A glimpse of our world"
          description="From elegant rooms to breathtaking event spaces, take a look inside The Central Suites."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {preview.map((item) => (
            <div key={item.id} className="group relative h-56 overflow-hidden rounded-lg">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-brand-950/70 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                <span className="text-sm font-medium text-white">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button to="/gallery" variant="light">
            View Full Gallery
          </Button>
        </div>
      </div>
    </section>
  )
}
