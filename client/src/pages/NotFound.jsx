import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-24 text-center">
      <div>
        <p className="font-serif text-6xl font-semibold text-brand-300">404</p>
        <h1 className="mt-4 font-serif text-2xl font-semibold text-brand-900">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-brand-600">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-8">
          <Button to="/">Return Home</Button>
        </div>
      </div>
    </div>
  )
}
