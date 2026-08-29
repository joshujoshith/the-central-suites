// Lightweight helper to join CSS class names.
// Usage: cn('a', condition && 'b', 'c')
function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default cn
