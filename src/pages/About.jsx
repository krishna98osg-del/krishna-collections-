import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SITE } from '../data/siteConfig.js'
import { heroImages } from '../data/media.js'
import { fadeUp, staggerContainer } from '../utils/animations.js'

const VALUES = [
  {
    title: 'Real Looms, Real Weavers',
    text: 'Every saree begins its journey on a handloom — Banarasi karigars in Varanasi, Kanjivaram weavers in Tamil Nadu — before it ever reaches you.',
  },
  {
    title: 'Six Yards, No Shortcuts',
    text: 'We work directly with weaving clusters so quality stays consistent from the first thread to the final zari border.',
  },
  {
    title: 'Made to Be Worn Again',
    text: 'A saree from Krishna Collections isn\u2019t a one-event purchase. It\u2019s built to be draped for years, passed down, and loved again.',
  },
]

export default function About() {
  return (
    <div>
      <section className="relative h-[52vh] min-h-[380px] overflow-hidden bg-warmblack">
        <img
          src={heroImages[1] || heroImages[0]}
          alt={`${SITE.name} brand story`}
          className="w-full h-full object-cover object-top opacity-80"
          onError={(e) => { e.currentTarget.style.opacity = 0.15 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-warmblack/90 via-warmblack/30 to-warmblack/10" />
        <div className="absolute inset-0 flex flex-col justify-end container-luxe pb-14">
          <motion.p variants={fadeUp} initial="hidden" animate="show" className="eyebrow text-gold-light mb-3">
            Our Story
          </motion.p>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.1 }}
            className="font-display italic text-4xl md:text-6xl text-ivory max-w-2xl"
          >
            Woven with intention, worn with pride.
          </motion.h1>
        </div>
      </section>

      <section className="container-luxe py-16 md:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-body text-warmblack/80 dark:text-ivory/80 text-base md:text-lg leading-relaxed">
            {SITE.name} started with a simple belief — that a saree is never
            just fabric. It's six yards of craft, patience and identity. We
            work with weaving families across India to bring Banarasi, silk,
            bridal and designer sarees to your wardrobe without losing what
            makes a handloom piece special: the hand behind it.
          </p>
        </div>
      </section>

      <section className="bg-blush/20 dark:bg-ivory/[0.03] py-16 md:py-24">
        <div className="container-luxe">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="grid sm:grid-cols-3 gap-10 md:gap-14"
          >
            {VALUES.map((v) => (
              <motion.div key={v.title} variants={fadeUp} className="text-center sm:text-left">
                <div className="w-10 h-px bg-gold mb-5 mx-auto sm:mx-0" />
                <h3 className="font-display italic text-2xl text-warmblack dark:text-ivory mb-3">
                  {v.title}
                </h3>
                <p className="font-body text-sm text-warmblack/65 dark:text-ivory/65 leading-relaxed">
                  {v.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="container-luxe py-16 md:py-24 text-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <p className="eyebrow text-gold mb-4">Visit Us</p>
          <p className="font-display italic text-2xl md:text-3xl text-warmblack dark:text-ivory mb-8 max-w-lg mx-auto">
            {SITE.address}
          </p>
          <Link
            to="/shop"
            className="inline-block bg-gold hover:bg-gold-dark transition-colors text-ivory font-body text-sm uppercase tracking-widest2 px-8 py-4 shadow-gold"
          >
            Explore the Collection
          </Link>
        </motion.div>
      </section>
    </div>
  )
}
