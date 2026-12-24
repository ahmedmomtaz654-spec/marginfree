import { SearchX } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ProductCard from './ProductCard'

export default function ProductGrid({ items }) {
  const { t } = useTranslation()
  if (!items.length) {
    return (
      <div className="grid place-items-center rounded-panel bg-paper px-6 py-16 text-center">
        <SearchX size={40} className="mb-3 text-ink-soft" aria-hidden="true" />
        <p className="font-bold">{t('products.noResults')}</p>
        <p className="text-ink-soft">{t('products.noResultsHint')}</p>
      </div>
    )
  }
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
      {items.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}
    </ul>
  )
}
