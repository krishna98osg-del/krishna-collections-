import { motion } from 'framer-motion'
import Hero from '../components/Hero.jsx'
import WeaveStrip from '../components/WeaveStrip.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import Newsletter from '../components/Newsletter.jsx'
import products from '../data/products.json'
import testimonials from '../data/testimonials.json'
import { fadeUp, staggerContainer } from '../utils/animations.js'

const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 8)
const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4)
const flashSale = products.filter((p) => p.isFlashSale).slice(0, 4)

function SectionHeading({ eyebrow, title }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="text-center mb-12"
    >
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display italic text-3xl md:text-4xl text-warmblack dark:text-ivory">{title}</h2>
    </motion.div>
  )
}

export default function Home() {
  return (
    <>
      <Hero />

      <WeaveStrip />

      {/* New Arrivals */}
      <section className="container-luxe py-24">
        <SectionHeading eyebrow="Just In" title="New Arrivals" />
        <ProductGrid products={newArrivals} />
      </section>

      {/* Flash Sale */}
      <section className="container-luxe py-24">
        <SectionHeading eyebrow="Limited Time" title="Flash Sale" />
        <ProductGrid products={flashSale} />
      </section>

      {/* Best Sellers */}
      <section className="bg-blush/20 dark:bg-ivory/5 py-24">
        <div className="container-luxe">
          <SectionHeading eyebrow="Most Loved" title="Best Sellers" />
          <ProductGrid products={bestSellers} />
        </div>
      </section>

      {/* Brand Story */}
      <section className="container-luxe py-24 grid md:grid-cols-2 gap-12 items-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <p className="eyebrow mb-3">Our Story</p>
          <h2 className="font-display italic text-3xl md:text-4xl text-warmblack dark:text-ivory mb-5">
            Six yards, woven with intention
          </h2>
          <p className="font-body text-warmblack/70 dark:text-ivory/70 leading-relaxed mb-4">
            Krishna Collections began as a single loom in a family courtyard and grew into a
            house that works directly with weaver clusters across Varanasi, Kanchipuram and
            Chanderi. Every saree we sell can be traced back to the hands that made it.
          </p>
          <p className="font-body text-warmblack/70 dark:text-ivory/70 leading-relaxed">
            We believe a saree should outlive a trend — so we choose fabric, zari and finish
            for longevity first, and let the silhouette speak for itself.
          </p>
        </motion.div>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="aspect-[4/5] bg-blush/30 dark:bg-ivory/10"
        >
          <img
            src="/assets/images/hero/hero-02.jpg"
            alt="Weaver at a handloom crafting a saree"
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => { e.currentTarget.style.opacity = 0 }}
          />
        </motion.div>
      </section>

      {/* Customer Reviews */}
      <section className="bg-blush/20 dark:bg-ivory/5 py-24">
        <div className="container-luxe">
          <SectionHeading eyebrow="Voices" title="What Our Customers Say" />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div key={t.id} variants={fadeUp}>
                <ReviewCard review={t} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
