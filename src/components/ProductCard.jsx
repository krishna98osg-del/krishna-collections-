import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import WishlistButton from './WishlistButton.jsx'
import { formatPrice } from '../utils/formatPrice.js'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product, onQuickView }) {
  const { addItem } = useCart()

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      className="group relative flex flex-col"
    >
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden bg-blush/30 dark:bg-ivory/5 aspect-[3/4]">
        <motion.img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full h-full object-cover"
          onError={(e) => { e.currentTarget.style.opacity = 0.15 }}
        />
        {product.discountPercent > 0 && (
          <span className="absolute top-3 left-3 bg-maroon text-ivory text-[10px] uppercase tracking-widest2 px-2 py-1">
            {product.discountPercent}% Off
          </span>
        )}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <WishlistButton product={product} />
          {onQuickView && (
            <motion.button
              variants={{ rest: { opacity: 0, x: 8 }, hover: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.25 }}
              aria-label="Quick view"
              onClick={(e) => {
                e.preventDefault()
                onQuickView()
              }}
              className="hidden md:grid place-items-center rounded-full bg-ivory/90 dark:bg-warmblack/90 shadow-soft w-9 h-9 text-warmblack dark:text-ivory hover:text-gold transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </motion.button>
          )}
        </div>

        {/* Quick-add appears on hover (desktop) */}
        <motion.button
          variants={{ rest: { y: 12, opacity: 0 }, hover: { y: 0, opacity: 1 } }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            e.preventDefault()
            addItem(product, 1)
          }}
          className="hidden md:block absolute bottom-3 left-3 right-3 bg-warmblack/90 text-ivory text-xs uppercase tracking-widest2 py-3 hover:bg-gold hover:text-warmblack transition-colors"
        >
          Add to Cart
        </motion.button>
      </Link>

      <div className="pt-4">
        <p className="eyebrow">{product.category}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-display text-lg text-warmblack dark:text-ivory mt-1 leading-snug">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-body text-sm text-warmblack dark:text-ivory">
            {formatPrice(product.finalPrice)}
          </span>
          {product.discountPercent > 0 && (
            <span className="font-body text-xs text-warmblack/40 dark:text-ivory/40 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-1 text-xs text-warmblack/60 dark:text-ivory/60">
          <span>★ {product.rating}</span>
          <span>({product.reviewCount})</span>
        </div>
      </div>
    </motion.div>
  )
}
