import { useState } from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '../utils/animations.js'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    // No backend — this is a portfolio project, so we just confirm locally.
    setSubmitted(true)
  }

  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="bg-warmblack dark:bg-ivory/5 py-20"
    >
      <div className="container-luxe text-center max-w-xl">
        <p className="eyebrow mb-3">Stay in the Weave</p>
        <h2 className="font-display italic text-3xl md:text-4xl text-ivory mb-4">
          Get first access to new drops & festive edits
        </h2>
        <p className="text-ivory/60 font-body text-sm mb-8">
          One email a week, no spam — just new arrivals, styling notes and quiet sales.
        </p>

        {submitted ? (
          <p className="text-gold font-body">Thank you — you're on the list.</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Email address"
              className="flex-1 max-w-xs bg-transparent border border-ivory/30 focus:border-gold px-4 py-3 text-ivory placeholder:text-ivory/40 outline-none"
            />
            <button
              type="submit"
              className="bg-gold hover:bg-gold-dark transition-colors text-ivory text-sm uppercase tracking-widest2 px-8 py-3"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </motion.section>
  )
}
