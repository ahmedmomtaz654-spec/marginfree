import { ImagePlus } from 'lucide-react'

// Shows a real photo when `src` is given; otherwise a clearly-marked editable placeholder.
export default function PhotoPlaceholder({ src, alt, label, className = '' }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`size-full object-cover ${className}`} />
  return (
    <div role="img" aria-label={alt} className={`grid size-full place-items-center bg-linear-to-br from-ink to-ink-soft p-4 text-center text-white/80 ${className}`}>
      <div>
        <ImagePlus className="mx-auto mb-2" size={32} aria-hidden="true" />
        <p className="text-sm font-semibold">{label}</p>
      </div>
    </div>
  )
}
