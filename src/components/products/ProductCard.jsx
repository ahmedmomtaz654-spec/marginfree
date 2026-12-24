import { Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { useCartStore } from '../../store/cartStore'
import { formatPrice, pick } from '../../utils/format'
import ProductBadge from './ProductBadge'
import ProductImage from './ProductImage'

export default function ProductCard({ product }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const addItem = useCartStore((s) => s.addItem)
  const name = pick(product, 'name', lang)

  return (
    <motion.article whileHover={{ y: -3 }} transition={{ duration: 0.15 }} className="flex h-full flex-col overflow-hidden rounded-panel border border-line bg-white">
      <Link to={`/products/${product.id}`} className="relative block aspect-square" aria-label={name}>
        <ProductImage product={product} alt={name} />
        <span className="absolute start-2 top-2"><ProductBadge type={product.badge} /></span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-3">
        <h3 className="line-clamp-2 min-h-[3.2em] font-bold leading-snug">
          <Link to={`/products/${product.id}`} className="hover:text-brand">{name}</Link>
        </h3>
        <div className="mt-auto flex items-end justify-between gap-2">
          <div>
            {product.offer && <del className="block text-sm text-ink-soft">{formatPrice(product.offer.oldPrice, lang)}</del>}
            <span className="price-tag text-lg">{formatPrice(product.price, lang)}</span>
          </div>
          <button
            type="button" onClick={() => addItem(product.id)}
            aria-label={t('product.addNamed', { name })}
            className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand text-white transition hover:bg-brand-dark active:scale-90"
          >
            <Plus size={22} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}
