import { motion } from 'framer-motion'
import { useWishlist } from '../context/WishlistContext.jsx'

export default function WishlistButton({ product, className = '' }) {
  const { isWishlisted, toggleWishlist } = useWishlist()
  const active = isWishlisted(product.id)

  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleWishlist(product)
      }}
      className={`grid place-items-center rounded-full bg-ivory/90 dark:bg-warmblack/90 shadow-soft w-9 h-9 transition-colors ${className}`}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill={active ? '#6B0F1A' : 'none'}
        stroke={active ? '#6B0F1A' : 'currentColor'}
        strokeWidth="1.5"
        className="text-warmblack dark:text-ivory"
      >
        <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 2.5 5 6 5c2 0 3.5 1 6 3.5C14.5 6 16 5 18 5c3.5 0 5.5 3.5 3.5 7.5C19 16.65 12 21 12 21z" />
      </svg>
    </motion.button>
  )
}
