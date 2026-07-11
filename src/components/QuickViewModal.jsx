import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import WishlistButton from './WishlistButton.jsx'
import { formatPrice } from '../utils/formatPrice.js'

export default function QuickViewModal({ product, onClose }) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-warmblack/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="bg-ivory dark:bg-warmblack w-full max-w-3xl max-h-[88vh] overflow-y-auto grid sm:grid-cols-2 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Close quick view"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-9 h-9 grid place-items-center rounded-full bg-ivory/90 dark:bg-warmblack/90 shadow-soft text-warmblack dark:text-ivory hover:text-gold transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <div className="aspect-[3/4] sm:aspect-auto bg-blush/30 dark:bg-ivory/5 relative">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.style.opacity = 0.15 }}
              />
              {product.discountPercent > 0 && (
                <span className="absolute top-4 left-4 bg-maroon text-ivory text-[10px] uppercase tracking-widest2 px-3 py-1.5">
                  {product.discountPercent}% Off
                </span>
              )}
            </div>

            <div className="p-7 sm:p-9 flex flex-col">
              <p className="eyebrow text-gold mb-2">{product.category}</p>
              <h2 className="font-display italic text-2xl sm:text-3xl text-warmblack dark:text-ivory leading-tight pr-8">
                {product.name}
              </h2>

              <div className="flex items-center gap-2 mt-3 text-xs font-body text-warmblack/60 dark:text-ivory/60">
                <span className="text-gold">★ {product.rating}</span>
                <span>({product.reviewCount} reviews)</span>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <span className="font-display text-xl text-warmblack dark:text-ivory">
                  {formatPrice(product.finalPrice)}
                </span>
                {product.discountPercent > 0 && (
                  <span className="font-body text-sm text-warmblack/40 dark:text-ivory/40 line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>

              <p className="font-body text-sm text-warmblack/65 dark:text-ivory/65 leading-relaxed mt-5 line-clamp-4">
                {product.description}
              </p>

              <div className="flex items-center gap-4 mt-7">
                <div className="flex items-center gap-3 border border-warmblack/20 dark:border-ivory/20 px-3 py-2.5">
                  <button aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="text-warmblack dark:text-ivory">−</button>
                  <span className="w-5 text-center font-body text-sm">{quantity}</span>
                  <button aria-label="Increase quantity" onClick={() => setQuantity((q) => q + 1)} className="text-warmblack dark:text-ivory">+</button>
                </div>
                <WishlistButton product={product} className="static shrink-0" />
              </div>

              <button
                onClick={handleAdd}
                disabled={!product.inStock}
                className="mt-4 bg-gold hover:bg-gold-dark disabled:opacity-40 transition-colors text-ivory font-body text-sm uppercase tracking-widest2 py-4"
              >
                {added ? 'Added ✓' : product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>

              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="text-center mt-4 font-body text-xs uppercase tracking-widest2 text-warmblack/60 dark:text-ivory/60 hover:text-gold transition-colors"
              >
                View Full Details →
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
