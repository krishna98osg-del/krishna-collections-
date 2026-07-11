import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[100] bg-ivory dark:bg-warmblack grid place-items-center"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-14 h-14">
          <span className="absolute inset-0 rounded-full border-2 border-gold/20" />
          <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold animate-spinSlow" />
          <span className="absolute inset-0 grid place-items-center font-display italic text-lg text-warmblack dark:text-ivory">
            K
          </span>
        </div>
        <p className="eyebrow">Krishna Collections</p>
      </div>
    </motion.div>
  )
}
