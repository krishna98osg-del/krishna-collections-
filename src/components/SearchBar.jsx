import { useState, useEffect } from 'react'

export default function SearchBar({ value, onChange, placeholder = 'Search sarees…' }) {
  const [local, setLocal] = useState(value || '')

  // Debounce so we don't re-filter the product grid on every keystroke
  useEffect(() => {
    const t = setTimeout(() => onChange(local), 250)
    return () => clearTimeout(t)
  }, [local])

  return (
    <div className="relative w-full">
      <input
        type="search"
        value={local}
        onChange={(e) => setLocal(e.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
        className="w-full bg-transparent border-b border-warmblack/20 dark:border-ivory/20 focus:border-gold py-3 pl-8 pr-4 font-body text-sm text-warmblack dark:text-ivory placeholder:text-warmblack/40 dark:placeholder:text-ivory/40 outline-none transition-colors"
      />
      <svg
        width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
        className="absolute left-0 top-1/2 -translate-y-1/2 text-warmblack/50 dark:text-ivory/50"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    </div>
  )
}
