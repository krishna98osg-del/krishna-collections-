import { useState } from 'react'
import { motion } from 'framer-motion'
import { SITE } from '../data/siteConfig.js'
import { fadeUp } from '../utils/animations.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // No backend yet — opens the user's email client pre-filled instead.
    const subject = encodeURIComponent(`Message from ${form.name || 'website visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <div className="container-luxe py-12 md:py-20">
      <motion.div variants={fadeUp} initial="hidden" animate="show" className="mb-12 max-w-xl">
        <p className="eyebrow text-gold mb-2">Get in Touch</p>
        <h1 className="font-display italic text-4xl md:text-5xl text-warmblack dark:text-ivory">
          Contact {SITE.name}
        </h1>
        <p className="text-warmblack/60 dark:text-ivory/60 font-body text-sm mt-3">
          Questions about an order, sizing, or a custom bridal piece? We'd love to hear from you.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-14">
        <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.1 }}>
          <div className="flex flex-col gap-8">
            <div>
              <p className="eyebrow text-warmblack/50 dark:text-ivory/50 mb-2">Email</p>
              <a href={`mailto:${SITE.email}`} className="font-display italic text-xl text-warmblack dark:text-ivory hover:text-gold transition-colors">
                {SITE.email}
              </a>
            </div>
            <div>
              <p className="eyebrow text-warmblack/50 dark:text-ivory/50 mb-2">Phone</p>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="font-display italic text-xl text-warmblack dark:text-ivory hover:text-gold transition-colors">
                {SITE.phone}
              </a>
            </div>
            <div>
              <p className="eyebrow text-warmblack/50 dark:text-ivory/50 mb-2">Store</p>
              <p className="font-display italic text-xl text-warmblack dark:text-ivory">
                {SITE.address}
              </p>
            </div>
            <div>
              <p className="eyebrow text-warmblack/50 dark:text-ivory/50 mb-3">Follow</p>
              <div className="flex gap-4 text-sm font-body">
                <a href={SITE.social.instagram} target="_blank" rel="noreferrer" className="text-warmblack/70 dark:text-ivory/70 hover:text-gold transition-colors">Instagram</a>
                <a href={SITE.social.facebook} target="_blank" rel="noreferrer" className="text-warmblack/70 dark:text-ivory/70 hover:text-gold transition-colors">Facebook</a>
                <a href={SITE.social.pinterest} target="_blank" rel="noreferrer" className="text-warmblack/70 dark:text-ivory/70 hover:text-gold transition-colors">Pinterest</a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.15 }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
        >
          <div>
            <label className="eyebrow text-warmblack/50 dark:text-ivory/50 block mb-2">Name</label>
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-warmblack/20 dark:border-ivory/20 focus:border-gold py-2.5 font-body text-sm text-warmblack dark:text-ivory outline-none transition-colors"
            />
          </div>
          <div>
            <label className="eyebrow text-warmblack/50 dark:text-ivory/50 block mb-2">Email</label>
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-warmblack/20 dark:border-ivory/20 focus:border-gold py-2.5 font-body text-sm text-warmblack dark:text-ivory outline-none transition-colors"
            />
          </div>
          <div>
            <label className="eyebrow text-warmblack/50 dark:text-ivory/50 block mb-2">Message</label>
            <textarea
              required
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-warmblack/20 dark:border-ivory/20 focus:border-gold py-2.5 font-body text-sm text-warmblack dark:text-ivory outline-none transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            className="self-start bg-gold hover:bg-gold-dark transition-colors text-ivory font-body text-sm uppercase tracking-widest2 px-8 py-4 shadow-gold"
          >
            Send Message
          </button>
          {sent && (
            <p className="text-xs font-body text-warmblack/60 dark:text-ivory/60">
              Opening your email app to send this — if it didn't open, email us directly at {SITE.email}.
            </p>
          )}
        </motion.form>
      </div>
    </div>
  )
}
