// Shared Framer Motion variants — keeps animation timing/easing consistent
// across the whole site instead of re-declaring the same tween everywhere.

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5 } },
}

// Parent wrapper: staggers its children's `fadeUp` animations
export const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

export const scaleOnHover = {
  rest: { scale: 1 },
  hover: { scale: 1.04, transition: { duration: 0.3, ease: 'easeOut' } },
}

// Page transition used by AnimatePresence around routed pages
export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.3 } },
}
