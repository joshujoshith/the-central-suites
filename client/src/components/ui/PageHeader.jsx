// Slim hero banner used at the top of inner pages.
export default function PageHeader({ title, subtitle, image }) {
  return (
    <section className="relative flex min-h-[40vh] items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: image ? `url(${image})` : undefined }}
      />
      <div className="absolute inset-0 bg-brand-950/70" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 py-20 text-center text-white">
        <h1 className="font-serif text-4xl font-semibold sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 text-lg text-brand-100">{subtitle}</p>}
      </div>
    </section>
  )
}
