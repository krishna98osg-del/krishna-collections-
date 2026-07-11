const CATEGORIES = ['Banarasi', 'Silk', 'Cotton', 'Bridal', 'Designer', 'Party Wear', 'Festive']
const PRICE_RANGES = [
  { label: 'Under ₹5,000', min: 0, max: 5000 },
  { label: '₹5,000 – ₹10,000', min: 5000, max: 10000 },
  { label: '₹10,000 – ₹15,000', min: 10000, max: 15000 },
  { label: 'Above ₹15,000', min: 15000, max: Infinity },
]

export default function FilterSidebar({ filters, onChange }) {
  const toggleCategory = (cat) => {
    const next = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat]
    onChange({ ...filters, categories: next })
  }

  const setPriceRange = (range) => {
    onChange({ ...filters, priceRange: filters.priceRange === range ? null : range })
  }

  const clearAll = () => onChange({ categories: [], priceRange: null })

  const hasActiveFilters = filters.categories.length > 0 || filters.priceRange

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-xl text-warmblack dark:text-ivory">Filter</h3>
        {hasActiveFilters && (
          <button onClick={clearAll} className="text-xs uppercase tracking-widest2 text-gold hover:text-gold-dark">
            Clear
          </button>
        )}
      </div>

      <div className="mb-8">
        <p className="eyebrow mb-3">Category</p>
        <div className="flex flex-col gap-2">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer text-sm font-body text-warmblack/80 dark:text-ivory/80">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={() => toggleCategory(cat)}
                className="accent-gold w-4 h-4"
              />
              {cat}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3">Price</p>
        <div className="flex flex-col gap-2">
          {PRICE_RANGES.map((range) => (
            <label key={range.label} className="flex items-center gap-2 cursor-pointer text-sm font-body text-warmblack/80 dark:text-ivory/80">
              <input
                type="radio"
                name="price-range"
                checked={filters.priceRange?.label === range.label}
                onChange={() => setPriceRange(range)}
                className="accent-gold w-4 h-4"
              />
              {range.label}
            </label>
          ))}
        </div>
      </div>
    </aside>
  )
}
