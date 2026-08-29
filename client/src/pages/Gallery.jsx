import { useMemo, useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import galleryImages from '../data/gallery'
import cn from '../utils/cn'

const categories = ['All', ...new Set(galleryImages.map((img) => img.category))]

const headerImage =
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1600&q=80'

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return galleryImages
    return galleryImages.filter((img) => img.category === activeCategory)
  }, [activeCategory])

  // Keyboard navigation + close for the lightbox.
  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i + 1) % filtered.length)
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIndex, filtered.length])

  return (
    <>
      <PageHeader
        title="Gallery"
        subtitle="Explore our rooms, venues and experiences in pictures."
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

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative block h-64 overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-brand-950/70 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                    <div className="text-left">
                      <p className="text-xs font-semibold uppercase tracking-wide text-brand-300">
                        {item.category}
                      </p>
                      <p className="text-sm font-medium text-white">{item.title}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center text-brand-500">
              <p>No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            className="absolute left-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length)
            }}
            aria-label="Previous"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <figure className="max-h-[85vh] max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightboxIndex].image}
              alt={filtered[lightboxIndex].title}
              className="max-h-[75vh] w-full rounded-lg object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-white">
              {filtered[lightboxIndex].title} · {filtered[lightboxIndex].category}
            </figcaption>
          </figure>

          <button
            type="button"
            className="absolute right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((i) => (i + 1) % filtered.length)
            }}
            aria-label="Next"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  )
}
