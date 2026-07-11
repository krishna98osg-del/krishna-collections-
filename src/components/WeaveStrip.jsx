import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import categories from '../data/categories.json'
import { staggerContainer } from '../utils/animations.js'

const circleVariant = {
  hidden: { opacity: 0, y: 22, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function WeaveStrip() {
  return (
    <section className="py-16 md:py-24 bg-ivory dark:bg-warmblack">
      <div className="container-luxe">
        <motion.div
          variants={circleVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="eyebrow text-gold mb-3">Shop By Weave</p>
          <h2 className="font-display italic text-3xl md:text-5xl text-warmblack dark:text-ivory">
            The Curated Edit
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="flex flex-wrap justify-center gap-x-6 gap-y-10 sm:gap-x-10 md:gap-x-14"
        >
          {categories.map((cat) => (
            <motion.div key={cat.slug} variants={circleVariant}>
              <Link
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="group flex flex-col items-center gap-3 w-20 sm:w-24"
              >
                <span className="relative block w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden ring-1 ring-warmblack/10 dark:ring-ivory/15 group-hover:ring-gold transition-all duration-500 shadow-[0_6px_24px_-8px_rgba(0,0,0,0.25)]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                  <span className="absolute inset-0 rounded-full bg-warmblack/0 group-hover:bg-warmblack/10 transition-colors duration-500" />
                </span>
                <span className="font-body text-xs sm:text-sm tracking-wide text-warmblack/80 dark:text-ivory/80 group-hover:text-gold transition-colors duration-300">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
