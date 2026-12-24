import { getCategoryImage, getProductImage } from '../../utils/images'

const ORIGINS = ['20% 30%', '50% 60%', '80% 40%', '35% 75%', '65% 25%']

// Fills its parent: the parent must be `relative` and have a defined size (e.g. aspect-square).
// Own photo (product.image or products/<id>.jpg) if available; otherwise a zoomed crop of the
// category's store photo. The crop differs per product so cards don't all look identical.
export default function ProductImage({ product, alt, className = '' }) {
  const own = product.image || getProductImage(product.id)
  if (own) return <img src={own} alt={alt} loading="lazy" className={`absolute inset-0 size-full object-cover ${className}`} />

  const n = Number(product.id) || 0
  const src = getCategoryImage(product.category)
  return (
    <div className={`absolute inset-0 overflow-hidden bg-paper ${className}`}>
      {src && (
        <img
          src={src} alt={alt} loading="lazy" className="size-full object-cover"
          style={{ transform: `scale(${1.2 + (n % 4) * 0.25})`, transformOrigin: ORIGINS[n % 5] }}
        />
      )}
    </div>
  )
}
