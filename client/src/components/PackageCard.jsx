import { Check, Sparkles } from 'lucide-react'
import Button from './ui/Button'
import cn from '../utils/cn'

// Renders a single event package card.
// `featured` highlights the middle package with accent styling.
export default function PackageCard({ pkg, featured = false }) {
  return (
    <article
      className={cn(
        'flex flex-col rounded-xl border p-8 shadow-sm',
        featured ? 'border-brand-700 bg-brand-900 text-brand-100' : 'border-brand-100 bg-white'
      )}
    >
      <div className="flex items-center gap-2">
        <Sparkles className={cn('h-5 w-5', featured ? 'text-brand-300' : 'text-brand-600')} />
        <h3
          className={cn(
            'font-serif text-xl font-semibold',
            featured ? 'text-white' : 'text-brand-900'
          )}
        >
          {pkg.name}
        </h3>
      </div>

      <p className={cn('mt-3 text-sm leading-relaxed', featured ? 'text-brand-200' : 'text-brand-600')}>
        {pkg.description}
      </p>

      <p className={cn('mt-6 text-2xl font-semibold', featured ? 'text-white' : 'text-brand-900')}>
        ₹{pkg.price.toLocaleString('en-IN')}
        <span className="text-sm font-normal opacity-70"> onwards</span>
      </p>

      <ul className={cn('mt-6 flex-1 space-y-3 text-sm', featured ? 'text-brand-100' : 'text-brand-700')}>
        {pkg.includes.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check className={cn('mt-0.5 h-4 w-4 shrink-0', featured ? 'text-brand-300' : 'text-brand-500')} />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Button
          to="/contact"
          variant={featured ? 'light' : 'primary'}
          isFullWidth
        >
          Enquire Now
        </Button>
      </div>
    </article>
  )
}
