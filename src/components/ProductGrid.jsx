import { useState } from 'react'
import { motion } from 'framer-motion'
import ProductCard from './ProductCard.jsx'
import QuickViewModal from './QuickViewModal.jsx'
import { staggerContainer, fadeUp } from '../utils/animations.js'

export default function ProductGrid({ products, loading = false, columns = 4 }) {
  const [quickViewProduct, setQuickViewProduct] = useState(null)

  const colClass =
    columns === 3
      ? 'sm:grid-cols-2 lg:grid-cols-3'
      : 'sm:grid-cols-2 lg:grid-cols-4'

  if (loading) {
    return (
      <div className={`grid grid-cols-2 ${colClass} gap-6 md:gap-8`}>
        {Array.from({ length: columns * 2 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3">
            <div className="aspect-[3/4] bg-blush/30 dark:bg-ivory/5 bg-[length:400px_100%] bg-no-repeat animate-shimmer bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <div className="h-3 w-2/3 bg-blush/30 dark:bg-ivory/10 rounded" />
            <div className="h-3 w-1/3 bg-blush/30 dark:bg-ivory/10 rounded" />
          </div>
        ))}
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="font-display text-2xl text-warmblack dark:text-ivory mb-2">No sarees found</p>
        <p className="text-warmblack/60 dark:text-ivory/60 text-sm">Try adjusting your filters or search terms.</p>
      </div>
    )
  }

  return (
    <>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className={`grid grid-cols-2 ${colClass} gap-6 md:gap-8`}
      >
        {products.map((product) => (
          <motion.div key={product.id} variants={fadeUp}>
            <ProductCard product={product} onQuickView={() => setQuickViewProduct(product)} />
          </motion.div>
        ))}
      </motion.div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </>
  )
}
