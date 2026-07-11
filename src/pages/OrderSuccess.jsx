import { Link, useLocation, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { formatPrice } from '../utils/formatPrice.js'

export default function OrderSuccess() {
  const { state } = useLocation()

  if (!state?.orderId) return <Navigate to="/" replace />

  return (
    <div className="container-luxe py-24 md:py-32 flex flex-col items-center text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-20 h-20 rounded-full bg-gold/15 grid place-items-center mb-8"
      >
        <motion.svg
          width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#C9A227" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
        >
          <motion.path
            d="M5 13l4 4L19 7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
        </motion.svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <p className="eyebrow text-gold mb-3">Order Confirmed</p>
        <h1 className="font-display italic text-3xl md:text-5xl text-warmblack dark:text-ivory mb-5">
          Thank you for your order.
        </h1>
        <p className="font-body text-sm text-warmblack/60 dark:text-ivory/60 max-w-md mx-auto">
          Order <span className="text-warmblack dark:text-ivory">#{state.orderId}</span> has been placed.
          {state.total ? ` Total paid: ${formatPrice(state.total)}.` : ''} A confirmation would normally
          land in your inbox — this is a portfolio build, so no real email is sent.
        </p>

        <div className="flex items-center justify-center gap-6 mt-10">
          <Link
            to="/shop"
            className="bg-gold hover:bg-gold-dark transition-colors text-ivory font-body text-sm uppercase tracking-widest2 px-8 py-4 shadow-gold"
          >
            Continue Shopping
          </Link>
          <Link
            to="/"
            className="font-body text-sm uppercase tracking-widest2 text-warmblack dark:text-ivory border-b border-warmblack/40 dark:border-ivory/40 pb-1 hover:border-gold hover:text-gold transition-colors"
          >
            Back Home
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
