// Reusable section heading used across all public pages.
import cn from '../../utils/cn'

export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  return (
    <div
      className={cn(
        'mb-10',
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'
      )}
    >
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-500">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-brand-600">{description}</p>}
    </div>
  )
}
