// Formats a number as Indian Rupees, e.g. 1234567 -> "₹12,34,567"
export function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

// Returns the discounted price given an original price and discount percent
export function getDiscountedPrice(price, discountPercent) {
  if (!discountPercent) return price
  return Math.round(price * (1 - discountPercent / 100))
}
