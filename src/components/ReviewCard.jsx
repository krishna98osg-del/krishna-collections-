export default function ReviewCard({ review }) {
  return (
    <div className="bg-white/60 dark:bg-ivory/5 p-6 shadow-soft flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        <img
          src={review.image}
          alt={review.name}
          className="w-11 h-11 rounded-full object-cover bg-blush/40"
          onError={(e) => { e.currentTarget.style.opacity = 0.15 }}
        />
        <div>
          <p className="font-display text-base text-warmblack dark:text-ivory leading-tight">{review.name}</p>
          <p className="text-xs text-warmblack/50 dark:text-ivory/50">{review.location}</p>
        </div>
      </div>
      <div className="text-gold text-sm mb-3" aria-label={`${review.rating} out of 5 stars`}>
        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
      </div>
      <p className="font-body text-sm text-warmblack/80 dark:text-ivory/70 leading-relaxed">
        "{review.text}"
      </p>
    </div>
  )
}
