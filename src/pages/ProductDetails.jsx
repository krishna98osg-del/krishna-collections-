import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import products from '../data/products.json'
import ProductGrid from '../components/ProductGrid.jsx'
import WishlistButton from '../components/WishlistButton.jsx'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/formatPrice.js'
import { fadeUp } from '../utils/animations.js'

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find((p) => String(p.id) === id)

  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0])
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0])
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  if (!product) return <Navigate to="/shop" replace />

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    addItem(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="container-luxe py-12 md:py-16">
      {/* Breadcrumb */}
      <p className="font-body text-xs text-warmblack/50 dark:text-ivory/50 mb-8">
        <Link to="/shop" className="hover:text-gold transition-colors">Shop</Link>
        {' / '}
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-gold transition-colors">
          {product.category}
        </Link>
        {' / '}
        <span className="text-warmblack/80 dark:text-ivory/80">{product.name}</span>
      </p>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="relative aspect-[3/4] bg-blush/30 dark:bg-ivory/5 overflow-hidden"
        >
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => { e.currentTarget.style.opacity = 0.15 }}
          />
          {product.discountPercent > 0 && (
            <span className="absolute top-4 left-4 bg-maroon text-ivory text-[10px] uppercase tracking-widest2 px-3 py-1.5">
              {product.discountPercent}% Off
            </span>
          )}
          <WishlistButton product={product} className="absolute top-4 right-4" />
        </motion.div>

        {/* Info */}
        <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.1 }}>
          <p className="eyebrow text-gold mb-3">{product.category}</p>
          <h1 className="font-display italic text-3xl md:text-4xl text-warmblack dark:text-ivory leading-tight">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mt-4 text-sm font-body text-warmblack/70 dark:text-ivory/70">
            <span className="flex items-center gap-1 text-gold">
              ★ {product.rating}
            </span>
            <span className="text-warmblack/40 dark:text-ivory/40">·</span>
            <span>{product.reviewCount} reviews</span>
            <span className="text-warmblack/40 dark:text-ivory/40">·</span>
            <span className={product.inStock ? 'text-emerald-700 dark:text-emerald-400' : 'text-maroon'}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <div className="flex items-center gap-3 mt-6">
            <span className="font-display text-2xl text-warmblack dark:text-ivory">
              {formatPrice(product.finalPrice)}
            </span>
            {product.discountPercent > 0 && (
              <span className="font-body text-base text-warmblack/40 dark:text-ivory/40 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          <p className="font-body text-sm text-warmblack/70 dark:text-ivory/70 leading-relaxed mt-6">
            {product.description}
          </p>

          <div className="mt-4 text-xs font-body text-warmblack/50 dark:text-ivory/50">
            Fabric: <span className="text-warmblack/80 dark:text-ivory/80">{product.fabric}</span>
          </div>

          {/* Colors */}
          {product.colors?.length > 0 && (
            <div className="mt-8">
              <p className="eyebrow text-warmblack/50 dark:text-ivory/50 mb-3">Color: {selectedColor}</p>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-4 py-2 text-xs font-body uppercase tracking-wide border transition-colors ${
                      selectedColor === c
                        ? 'border-gold text-gold'
                        : 'border-warmblack/20 dark:border-ivory/20 text-warmblack/70 dark:text-ivory/70 hover:border-gold hover:text-gold'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes?.length > 0 && (
            <div className="mt-6">
              <p className="eyebrow text-warmblack/50 dark:text-ivory/50 mb-3">Size</p>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 text-xs font-body border transition-colors ${
                      selectedSize === s
                        ? 'border-gold text-gold'
                        : 'border-warmblack/20 dark:border-ivory/20 text-warmblack/70 dark:text-ivory/70 hover:border-gold hover:text-gold'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to cart */}
          <div className="flex items-center gap-4 mt-9">
            <div className="flex items-center gap-4 border border-warmblack/20 dark:border-ivory/20 px-4 py-3">
              <button
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-warmblack dark:text-ivory"
              >
                −
              </button>
              <span className="w-5 text-center font-body text-sm">{quantity}</span>
              <button
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="text-warmblack dark:text-ivory"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 bg-gold hover:bg-gold-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-ivory font-body text-sm uppercase tracking-widest2 py-4"
            >
              {added ? 'Added ✓' : product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-24">
          <p className="eyebrow mb-3 text-center">You May Also Like</p>
          <h2 className="font-display italic text-3xl text-warmblack dark:text-ivory text-center mb-12">
            More from {product.category}
          </h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  )
}
