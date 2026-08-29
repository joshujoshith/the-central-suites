import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Hotel, User, LogOut } from 'lucide-react'
import Button from '../components/ui/Button'
import cn from '../utils/cn'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/events', label: 'Events & Banquets' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const { user, logout } = useAuth()

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Add a background once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open ? 'bg-white/95 shadow-md backdrop-blur' : 'bg-transparent'
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <Hotel
            className={cn('h-7 w-7', scrolled || open ? 'text-brand-800' : 'text-white')}
          />
          <span
            className={cn(
              'font-serif text-lg font-semibold tracking-wide',
              scrolled || open ? 'text-brand-900' : 'text-white'
            )}
          >
            The Central Suites
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition',
                  scrolled ? 'text-brand-900 hover:text-brand-600' : 'text-white hover:text-brand-100',
                  isActive && (scrolled ? 'text-brand-600' : 'text-brand-100 underline underline-offset-4')
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="flex items-center gap-3 pl-2">
            {user ? (
              <>
                <Link
                  to="/account"
                  className={cn(
                    'inline-flex items-center gap-1.5 text-sm font-medium transition',
                    scrolled ? 'text-brand-900 hover:text-brand-600' : 'text-white hover:text-brand-100'
                  )}
                >
                  <User className="h-4 w-4" /> {user.name}
                </Link>
                <button
                  type="button"
                  onClick={() => logout()}
                  className={cn(
                    'inline-flex items-center gap-1.5 text-sm font-medium transition',
                    scrolled ? 'text-brand-900 hover:text-brand-600' : 'text-white hover:text-brand-100'
                  )}
                >
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={cn(
                    'text-sm font-medium transition',
                    scrolled ? 'text-brand-900 hover:text-brand-600' : 'text-white hover:text-brand-100'
                  )}
                >
                  Login
                </Link>
                <Button
                  to="/register"
                  variant={scrolled ? 'secondary' : 'outlineLight'}
                  size="sm"
                >
                  Register
                </Button>
              </>
            )}
            <Button
              to="/rooms"
              variant={scrolled ? 'primary' : 'light'}
              size="sm"
            >
              Book Your Stay
            </Button>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className={cn('lg:hidden', scrolled || open ? 'text-brand-900' : 'text-white')}
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      {open && (
        <div className="border-t border-brand-100 bg-white px-4 pb-6 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3 py-2.5 text-sm font-medium text-brand-900 hover:bg-brand-50',
                    isActive && 'bg-brand-50 text-brand-700'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-brand-100 pt-4">
              {user ? (
                <>
                  <Button to="/account" variant="secondary" isFullWidth>
                    My Account
                  </Button>
                  <Button isFullWidth onClick={() => logout()}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button to="/login" variant="secondary" isFullWidth>
                    Login
                  </Button>
                  <Button to="/register" isFullWidth>
                    Register
                  </Button>
                </>
              )}
              <Button to="/rooms" variant={user ? 'secondary' : 'primary'} isFullWidth>
                Book Your Stay
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
