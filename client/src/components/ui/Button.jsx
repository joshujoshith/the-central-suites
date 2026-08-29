import { Link } from 'react-router-dom'
import cn from '../../utils/cn'

// Reusable button that renders either a <Link> or a <button>,
// depending on whether a `to` prop is provided.
const variants = {
  primary: 'bg-brand-800 text-white hover:bg-brand-900',
  secondary: 'border border-brand-800 text-brand-900 hover:bg-brand-50',
  light: 'bg-white text-brand-900 hover:bg-brand-50',
  outlineLight: 'border border-white text-white hover:bg-white/10',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-3.5 text-base',
}

export default function Button({
  children,
  to,
  variant = 'primary',
  size = 'md',
  className,
  isFullWidth,
  type = 'button',
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-md font-semibold tracking-wide transition',
    'focus:outline-none focus:ring-2 focus:ring-brand-500/50',
    variants[variant],
    sizes[size],
    isFullWidth && 'w-full',
    className
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
