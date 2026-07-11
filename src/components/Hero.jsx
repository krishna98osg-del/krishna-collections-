import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState, useCallback } from 'react'
import { heroImages, heroVideos } from '../data/media.js'
import { SITE } from '../data/siteConfig.js'

// Play all three hero videos back to back, then loop from the start —
// like a story reel: main → fashion banner → festival → main...
const VIDEO_SEQUENCE = [heroVideos.main, heroVideos.fashionBanner, heroVideos.festival]

export default function Hero() {
  const [videoFailed, setVideoFailed] = useState(false)
  const [current, setCurrent] = useState(0)

  const handleEnded = useCallback(() => {
    setCurrent((c) => (c + 1) % VIDEO_SEQUENCE.length)
  }, [])

  return (
    <section className="relative w-full h-screen min-h-[640px] overflow-hidden bg-warmblack">
      {/* Background: 3 videos auto-cycle in sequence, crossfading into each other.
          Falls back to a static image if video playback isn't supported. */}
      <div className="absolute inset-0">
        {!videoFailed ? (
          <AnimatePresence mode="sync">
            <motion.video
              key={current}
              className="absolute inset-0 w-full h-full object-cover object-top"
              src={VIDEO_SEQUENCE[current]}
              poster={heroImages[0]}
              autoPlay
              muted
              playsInline
              onEnded={handleEnded}
              onError={() => setVideoFailed(true)}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
            />
          </AnimatePresence>
        ) : (
          <img
            src={heroImages[0]}
            alt={`Model draped in a handwoven silk saree — ${SITE.name}`}
            className="w-full h-full object-cover object-top"
            loading="eager"
            fetchpriority="high"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-warmblack/75 via-warmblack/25 to-warmblack/15" />
      </div>

      {/* Signature element: a thin diagonal gold "pallu" accent in the top-right corner,
          echoing the fall of a saree drape. Subtle — doesn't block the video/image. */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 h-full w-1/3 bg-gold-gradient opacity-20 origin-top-left animate-unfurl-thin pointer-events-none"
        style={{ clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }}
      />

      {/* Story-style progress indicator — shows which of the 3 reels is playing */}
      {!videoFailed && (
        <div className="absolute top-7 left-1/2 -translate-x-1/2 z-20 flex gap-2 w-[min(70%,320px)]">
          {VIDEO_SEQUENCE.map((_, i) => (
            <div key={i} className="relative h-[2px] flex-1 bg-ivory/25 overflow-hidden rounded-full">
              {i === current && (
                <motion.div
                  layoutId="hero-progress"
                  className="absolute inset-y-0 left-0 bg-gold"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 7, ease: 'linear' }}
                />
              )}
              {i < current && <div className="absolute inset-0 bg-gold" />}
            </div>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 h-full container-luxe flex flex-col justify-end pb-28 md:pb-36">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow text-gold-light mb-4"
        >
          {SITE.heroEyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.78, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display italic text-ivory text-5xl sm:text-6xl md:text-7xl leading-[1.05] max-w-2xl [text-shadow:0_2px_24px_rgba(0,0,0,0.35)]"
        >
          Woven for the moments<br />you'll wear again.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-ivory/80 font-body font-light mt-6 max-w-md text-base md:text-lg"
        >
          Handpicked Banarasi, Kanjivaram silk and bridal weaves —
          each saree carries six yards of craft from a real loom to you.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex items-center gap-6"
        >
          <Link
            to="/shop"
            className="group relative overflow-hidden bg-gold text-ivory font-body text-sm uppercase tracking-widest2 px-8 py-4 shadow-gold"
          >
            <span className="relative z-10">Explore the Edit</span>
            <span className="absolute inset-0 bg-gold-dark translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out" />
          </Link>
          <Link
            to="/shop?category=Bridal"
            className="font-body text-sm uppercase tracking-widest2 text-ivory border-b border-ivory/50 pb-1 hover:border-gold hover:text-gold transition-colors duration-300"
          >
            Bridal Collection
          </Link>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ivory/70"
      >
        <span className="text-[10px] uppercase tracking-widest2">Scroll</span>
        <motion.span
          animate={{ scaleY: [1, 0.4, 1], opacity: [1, 0.4, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 bg-ivory/50 origin-top"
        />
      </motion.div>
    </section>
  )
}
