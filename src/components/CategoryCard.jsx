import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function CategoryCard({ category }) {
  return (
    <motion.div initial="rest" whileHover="hover" className="relative">
      <Link to={`/shop?category=${encodeURIComponent(category.name)}`} className="block relative overflow-hidden aspect-[4/5]">
        <motion.img
          src={category.image}
          alt={category.name}
          loading="lazy"
          variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full h-full object-cover"
          onError={(e) => { e.currentTarget.style.opacity = 0.15 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-warmblack/70 via-warmblack/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display italic text-2xl text-ivory">{category.name}</h3>
          <p className="text-ivory/70 text-xs font-body mt-1 max-w-[85%]">{category.description}</p>
        </div>
      </Link>
    </motion.div>
  )
}
