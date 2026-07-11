import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useWishlist } from '../context/WishlistContext.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import { fadeUp } from '../utils/animations.js'

export default function Wishlist() {
  const { items } = useWishlist()

  if (items.length === 0) {
    return (
      <div className="container-luxe py-24 text-center">
        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <p className="eyebrow text-gold mb-3">Your Wishlist</p>
          <h1 className="font-display italic text-3xl md:text-4xl text-warmblack dark:text-ivory mb-5">
            Nothing saved yet.
          </h1>
          <p className="font-body text-sm text-warmblack/60 dark:text-ivory/60 mb-8">
            Tap the heart on any saree to save it here for later.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-gold hover:bg-gold-dark transition-colors text-ivory font-body text-sm uppercase tracking-widest2 px-8 py-4 shadow-gold"
          >
            Browse Sarees
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="container-luxe py-12 md:py-16">
      <motion.div variants={fadeUp} initial="hidden" animate="show" className="mb-10">
        <p className="eyebrow text-gold mb-2">Your Wishlist</p>
        <h1 className="font-display italic text-4xl md:text-5xl text-warmblack dark:text-ivory">
          {items.length} Saved {items.length === 1 ? 'Saree' : 'Sarees'}
        </h1>
      </motion.div>

      <ProductGrid products={items} />
    </div>
  )
}
