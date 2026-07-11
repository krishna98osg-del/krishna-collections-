import { useState, useEffect } from 'react'

// Generic Local Storage-backed state — used by Cart, Wishlist and Theme.
// Reads once on mount, writes on every change. No backend involved.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage full or unavailable — fail silently, app still works in-memory
    }
  }, [key, value])

  return [value, setValue]
}
