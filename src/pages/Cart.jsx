import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/formatPrice.js'
import { fadeUp, staggerContainer } from '../utils/animations.js'

export default function Cart() {
  const { items, removeItem, updateQuantity, subtotal, count } = useCart()

  if (items.length === 0) {
    return (
      <div className="container-luxe py-24 text-center">
        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <p className="eyebrow text-gold mb-3">Your Bag</p>
          <h1 className="font-display italic text-3xl md:text-4xl text-warmblack dark:text-ivory mb-5">
            It's looking a little empty here.
          </h1>
          <p className="font-body text-sm text-warmblack/60 dark:text-ivory/60 mb-8">
            Your cart is waiting for a saree worth draping.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-gold hover:bg-gold-dark transition-colors text-ivory font-body text-sm uppercase tracking-widest2 px-8 py-4 shadow-gold"
          >
            Start Shopping
          </Link>
        </motion.div>
      </div>
    )
  }

  const shipping = subtotal >= 3000 ? 0 : 149
  const total = subtotal + shipping

  return (
    <div className="container-luxe py-12 md:py-16">
      <motion.div variants={fadeUp} initial="hidden" animate="show" className="mb-10">
        <p className="eyebrow text-gold mb-2">Your Bag</p>
        <h1 className="font-display italic text-4xl md:text-5xl text-warmblack dark:text-ivory">
          {count} {count === 1 ? 'Item' : 'Items'}
        </h1>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Item list */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="lg:col-span-2 flex flex-col divide-y divide-warmblack/10 dark:divide-ivory/10"
        >
          {items.map((item) => (
            <motion.div key={item.id} variants={fadeUp} className="flex gap-5 py-6 first:pt-0">
              <Link to={`/product/${item.id}`} className="shrink-0">
                <img
                  src={item.images?.[0]}
                  alt={item.name}
                  className="w-24 h-32 sm:w-28 sm:h-36 object-cover bg-blush/30 dark:bg-ivory/5"
                  onError={(e) => { e.currentTarget.style.opacity = 0.15 }}
                />
              </Link>
              <div className="flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="eyebrow text-warmblack/50 dark:text-ivory/50">{item.category}</p>
                    <Link to={`/product/${item.id}`}>
                      <h3 className="font-display text-lg md:text-xl text-warmblack dark:text-ivory mt-1 leading-snug hover:text-gold transition-colors">
                        {item.name}
                      </h3>
                    </Link>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                    className="text-warmblack/40 dark:text-ivory/40 hover:text-maroon transition-colors shrink-0"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>

                <div className="flex items-center justify-between mt-auto pt-4">
                  <div className="flex items-center gap-3 border border-warmblack/20 dark:border-ivory/20 px-3 py-2">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity" className="text-warmblack dark:text-ivory">−</button>
                    <span className="text-sm w-5 text-center font-body">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity" className="text-warmblack dark:text-ivory">+</button>
                  </div>
                  <span className="font-body text-base text-warmblack dark:text-ivory">
                    {formatPrice(item.finalPrice * item.quantity)}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Summary */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.15 }}
          className="lg:col-span-1 h-fit bg-blush/20 dark:bg-ivory/[0.03] p-7"
        >
          <h2 className="font-display italic text-2xl text-warmblack dark:text-ivory mb-6">Order Summary</h2>
          <div className="flex flex-col gap-3 font-body text-sm text-warmblack/70 dark:text-ivory/70">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-gold">
                Add {formatPrice(3000 - subtotal)} more for free shipping
              </p>
            )}
          </div>
          <div className="flex justify-between items-center mt-6 pt-6 border-t border-warmblack/10 dark:border-ivory/10 font-body text-warmblack dark:text-ivory">
            <span className="uppercase text-xs tracking-widest2">Total</span>
            <span className="text-xl">{formatPrice(total)}</span>
          </div>
          <Link
            to="/checkout"
            className="block text-center mt-7 bg-gold hover:bg-gold-dark transition-colors text-ivory font-body text-sm uppercase tracking-widest2 py-4"
          >
            Proceed to Checkout
          </Link>
          <Link
            to="/shop"
            className="block text-center mt-4 text-xs font-body text-warmblack/60 dark:text-ivory/60 hover:text-gold transition-colors"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
