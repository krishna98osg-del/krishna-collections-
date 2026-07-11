import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../context/ThemeContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import { SITE } from '../data/siteConfig.js'
import CartDrawer from './CartDrawer.jsx'

const NAV_LINKS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/categories' },
  { label: 'Bridal', to: '/shop?category=Bridal' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { count } = useCart()
  const { items: wishlistItems } = useWishlist()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory/90 dark:bg-warmblack/90 backdrop-blur-md shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-luxe flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-baseline gap-1 select-none">
          <span className="font-display italic text-2xl md:text-3xl tracking-wide text-warmblack dark:text-ivory">
            {SITE.name}
          </span>
          <span className="hidden sm:inline eyebrow ml-2">{SITE.tagline}</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `font-body text-sm uppercase tracking-widest2 transition-colors hover:text-gold ${
                    isActive ? 'text-gold' : 'text-warmblack dark:text-ivory'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Icons */}
        <div className="flex items-center gap-5">
          <button
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
            className="text-warmblack dark:text-ivory hover:text-gold transition-colors"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <Link aria-label="Search" to="/shop" className="hidden sm:block text-warmblack dark:text-ivory hover:text-gold transition-colors">
            <SearchIcon />
          </Link>
          <Link aria-label="Wishlist" to="/wishlist" className="relative text-warmblack dark:text-ivory hover:text-gold transition-colors">
            <HeartIcon />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-ivory text-[10px] w-4 h-4 rounded-full grid place-items-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>
          <button
            aria-label="Open cart"
            onClick={() => setCartOpen(true)}
            className="relative text-warmblack dark:text-ivory hover:text-gold transition-colors"
          >
            <BagIcon />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-ivory text-[10px] w-4 h-4 rounded-full grid place-items-center">
                {count}
              </span>
            )}
          </button>
          <button
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="lg:hidden text-warmblack dark:text-ivory"
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-warmblack/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
              className="absolute right-0 top-0 h-full w-[78%] max-w-sm bg-ivory dark:bg-warmblack p-8 flex flex-col gap-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="self-end text-warmblack dark:text-ivory"
              >
                <CloseIcon />
              </button>
              <ul className="flex flex-col gap-6 mt-4">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <NavLink
                      to={link.to}
                      onClick={() => setMenuOpen(false)}
                      className="font-display text-2xl text-warmblack dark:text-ivory hover:text-gold transition-colors"
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  )
}

/* Inline icon set — no icon library needed, keeps bundle light for 4GB RAM machines */
function iconProps() {
  return { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }
}
function SearchIcon() {
  return <svg {...iconProps()}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" /></svg>
}
function HeartIcon() {
  return <svg {...iconProps()}><path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 2.5 5 6 5c2 0 3.5 1 6 3.5C14.5 6 16 5 18 5c3.5 0 5.5 3.5 3.5 7.5C19 16.65 12 21 12 21z" /></svg>
}
function BagIcon() {
  return <svg {...iconProps()}><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8V6a3 3 0 016 0v2" /></svg>
}
function MenuIcon() {
  return <svg {...iconProps()}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
}
function CloseIcon() {
  return <svg {...iconProps()}><path d="M6 6l12 12M18 6L6 18" /></svg>
}
function SunIcon() {
  return <svg {...iconProps()}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
}
function MoonIcon() {
  return <svg {...iconProps()}><path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z" /></svg>
}
