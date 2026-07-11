import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '../utils/animations.js'

export default function StaticPage({ eyebrow, title, intro, sections, faq }) {
  return (
    <div className="container-luxe py-12 md:py-20 max-w-3xl">
      <motion.div variants={fadeUp} initial="hidden" animate="show" className="mb-12">
        <p className="eyebrow text-gold mb-2">{eyebrow}</p>
        <h1 className="font-display italic text-4xl md:text-5xl text-warmblack dark:text-ivory mb-4">
          {title}
        </h1>
        {intro && (
          <p className="font-body text-sm text-warmblack/60 dark:text-ivory/60 leading-relaxed">
            {intro}
          </p>
        )}
      </motion.div>

      {sections && (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-10"
        >
          {sections.map((s) => (
            <motion.div key={s.heading} variants={fadeUp}>
              <h2 className="font-display text-xl text-warmblack dark:text-ivory mb-2">{s.heading}</h2>
              <p className="font-body text-sm text-warmblack/65 dark:text-ivory/65 leading-relaxed">
                {s.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}

      {faq && (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="flex flex-col divide-y divide-warmblack/10 dark:divide-ivory/10"
        >
          {faq.map((item) => (
            <motion.details key={item.q} variants={fadeUp} className="group py-5">
              <summary className="flex items-center justify-between cursor-pointer font-display text-lg text-warmblack dark:text-ivory">
                {item.q}
                <span className="text-gold ml-4 group-open:rotate-45 transition-transform duration-300 text-2xl leading-none">+</span>
              </summary>
              <p className="font-body text-sm text-warmblack/65 dark:text-ivory/65 leading-relaxed mt-3">
                {item.a}
              </p>
            </motion.details>
          ))}
        </motion.div>
      )}
    </div>
  )
}
