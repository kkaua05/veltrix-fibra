import { Star } from 'lucide-react'
import { cn } from '../../utils/dom'

interface StarRatingProps {
  rating: number
  max?: number
  className?: string
  /** Color class for filled stars. */
  filledClassName?: string
  emptyClassName?: string
}

export function StarRating({
  rating,
  max = 5,
  className,
  filledClassName = 'fill-brand text-brand',
  emptyClassName = 'fill-transparent text-line',
}: StarRatingProps) {
  return (
    <div className={cn('flex gap-1', className)}>
      <span className="sr-only">{`Avaliação: ${rating} de ${max} estrelas`}</span>
      {Array.from({ length: max }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          strokeWidth={1.5}
          className={cn('size-4', index < rating ? filledClassName : emptyClassName)}
        />
      ))}
    </div>
  )
}
