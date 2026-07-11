import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/formatPrice.js'

export default function CartDrawer({ open, onClose }) {
  const { items, removeItem, updateQuantity, subtotal } = useCart()

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-warmblack/40 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
            className="absolute right-0 top-0 h-full w-full max-w-md bg-ivory dark:bg-warmblack flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-warmblack/10 dark:border-ivory/10">
              <h2 className="font-display text-2xl text-warmblack dark:text-ivory">Your Bag ({items.length})</h2>
              <button aria-label="Close cart" onClick={onClose} className="text-warmblack dark:text-ivory hover:text-gold">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
              {items.length === 0 && (
                <p className="text-warmblack/60 dark:text-ivory/60 font-body text-sm text-center mt-10">
                  Your bag is empty. Time to find a saree you'll love.
                </p>
              )}
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <img
                    src={item.images?.[0]}
                    alt={item.name}
                    className="w-20 h-24 object-cover bg-blush/30 shrink-0"
                    onError={(e) => { e.currentTarget.style.opacity = 0.15 }}
                  />
                  <div className="flex-1 flex flex-col">
                    <p className="font-display text-base text-warmblack dark:text-ivory leading-tight">{item.name}</p>
                    <p className="text-xs text-warmblack/50 dark:text-ivory/50 mt-1">{item.category}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-2 border border-warmblack/20 dark:border-ivory/20 px-2 py-1">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity">−</button>
                        <span className="text-sm w-5 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity">+</button>
                      </div>
                      <span className="text-sm font-body">{formatPrice(item.finalPrice * item.quantity)}</span>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.id)} aria-label="Remove item" className="text-warmblack/40 dark:text-ivory/40 hover:text-maroon self-start">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-warmblack/10 dark:border-ivory/10">
                <div className="flex items-center justify-between mb-4 font-body text-warmblack dark:text-ivory">
                  <span className="uppercase text-xs tracking-widest2">Subtotal</span>
                  <span className="text-lg">{formatPrice(subtotal)}</span>
                </div>
                <Link
                  to="/checkout"
                  onClick={onClose}
                  className="block text-center bg-gold hover:bg-gold-dark transition-colors text-ivory font-body text-sm uppercase tracking-widest2 py-4"
                >
                  Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
