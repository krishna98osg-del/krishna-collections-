import { motion } from 'framer-motion'
import CategoryCard from '../components/CategoryCard.jsx'
import categories from '../data/categories.json'
import { fadeUp, staggerContainer } from '../utils/animations.js'

export default function Categories() {
  return (
    <div className="container-luxe py-12 md:py-16">
      <motion.div variants={fadeUp} initial="hidden" animate="show" className="mb-12 max-w-xl">
        <p className="eyebrow text-gold mb-2">Explore by Weave</p>
        <h1 className="font-display italic text-4xl md:text-5xl text-warmblack dark:text-ivory">
          Our Collections
        </h1>
        <p className="text-warmblack/60 dark:text-ivory/60 font-body text-sm mt-3">
          From heritage Banarasi zari to contemporary designer drapes — seven
          worlds of craft, each with a story woven into six yards.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-7"
      >
        {categories.map((cat) => (
          <motion.div key={cat.slug} variants={fadeUp}>
            <CategoryCard category={cat} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
