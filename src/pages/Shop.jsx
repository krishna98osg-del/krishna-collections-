import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductGrid from '../components/ProductGrid.jsx'
import FilterSidebar from '../components/FilterSidebar.jsx'
import SearchBar from '../components/SearchBar.jsx'
import products from '../data/products.json'
import { fadeUp } from '../utils/animations.js'

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category')

  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState({
    categories: initialCategory ? [initialCategory] : [],
    priceRange: null,
  })
  const [sort, setSort] = useState('featured')

  // Keep filters in sync if the category changes via URL (e.g. nav link clicked again)
  useEffect(() => {
    if (initialCategory && !filters.categories.includes(initialCategory)) {
      setFilters((f) => ({ ...f, categories: [initialCategory] }))
    }
  }, [initialCategory])

  const filtered = useMemo(() => {
    let list = [...products]

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.color.toLowerCase().includes(q)
      )
    }

    if (filters.categories.length > 0) {
      list = list.filter((p) => filters.categories.includes(p.category))
    }

    if (filters.priceRange) {
      const { min, max } = filters.priceRange
      list = list.filter((p) => p.finalPrice >= min && p.finalPrice <= max)
    }

    switch (sort) {
      case 'price-low':
        list.sort((a, b) => a.finalPrice - b.finalPrice)
        break
      case 'price-high':
        list.sort((a, b) => b.finalPrice - a.finalPrice)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        list.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0))
        break
      default:
        break
    }

    return list
  }, [search, filters, sort])

  const handleFilterChange = (next) => {
    setFilters(next)
    if (next.categories.length === 1) {
      setSearchParams({ category: next.categories[0] })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div className="container-luxe py-12 md:py-16">
      <motion.div variants={fadeUp} initial="hidden" animate="show" className="mb-10">
        <p className="eyebrow text-gold mb-2">The Full Edit</p>
        <h1 className="font-display italic text-4xl md:text-5xl text-warmblack dark:text-ivory">
          Shop All Sarees
        </h1>
        <p className="text-warmblack/60 dark:text-ivory/60 font-body text-sm mt-3">
          {filtered.length} {filtered.length === 1 ? 'saree' : 'sarees'} found
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
        <FilterSidebar filters={filters} onChange={handleFilterChange} />

        <div className="flex-1">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between mb-8">
            <div className="max-w-sm w-full">
              <SearchBar value={search} onChange={setSearch} />
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent border border-warmblack/20 dark:border-ivory/20 text-sm font-body text-warmblack dark:text-ivory px-4 py-2.5 outline-none focus:border-gold cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          <ProductGrid products={filtered} />
        </div>
      </div>
    </div>
  )
}
