import { Star } from 'lucide-react'

export function StarRating({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Note : ${rating} sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < rating
              ? 'h-4 w-4 fill-primary text-primary'
              : 'h-4 w-4 text-border'
          }
          aria-hidden="true"
        />
      ))}
    </div>
  )
}
