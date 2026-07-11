import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <div className="container-luxe py-28 md:py-36 flex flex-col items-center text-center min-h-[60vh] justify-center">
      <motion.p
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-display italic text-8xl md:text-9xl text-gold/30 select-none"
      >
        404
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
      >
        <h1 className="font-display italic text-3xl md:text-4xl text-warmblack dark:text-ivory mt-4 mb-4">
          This page has slipped off the loom.
        </h1>
        <p className="font-body text-sm text-warmblack/60 dark:text-ivory/60 max-w-sm mx-auto mb-9">
          The page you're looking for doesn't exist or may have moved.
        </p>
        <Link
          to="/"
          className="inline-block bg-gold hover:bg-gold-dark transition-colors text-ivory font-body text-sm uppercase tracking-widest2 px-8 py-4 shadow-gold"
        >
          Back to Home
        </Link>
      </motion.div>
    </div>
  )
}
