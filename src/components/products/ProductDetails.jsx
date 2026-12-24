import { ArrowRight, ArrowLeft } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { categories } from '../../data/categories'
import { useCartStore } from '../../store/cartStore'
import { formatPrice, pick } from '../../utils/format'
import Button from '../common/Button'
import DemoNotice from '../common/DemoNotice'
import ProductBadge from './ProductBadge'
import ProductImage from './ProductImage'

export default function ProductDetails({ product }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const addItem = useCartStore((s) => s.addItem)
  const cat = categories.find((c) => c.id === product.category)
  const Back = lang === 'ar' ? ArrowRight : ArrowLeft
  const name = pick(product, 'name', lang)

  return (
    <div>
      <Link to="/products" className="mb-4 inline-flex items-center gap-2 font-bold text-brand hover:underline"><Back size={18} aria-hidden="true" />{t('product.back')}</Link>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-panel border border-line"><ProductImage product={product} alt={name} /></div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            {cat && <span className="text-sm font-semibold text-ink-soft">{pick(cat, 'name', lang)}</span>}
            <ProductBadge type={product.badge} />
          </div>
          <h1 className="text-3xl font-black">{name}</h1>
          <p className="text-lg text-ink-soft">{pick(product, 'description', lang)}</p>
          <div>
            {product.offer && <del className="block text-ink-soft">{formatPrice(product.offer.oldPrice, lang)}</del>}
            <span className="price-tag text-3xl">{formatPrice(product.price, lang)}</span>
          </div>
          <DemoNotice />
          <p className="text-sm text-ink-soft">{t('demo.photos')}</p>
          <Button size="lg" onClick={() => addItem(product.id)} className="sm:w-fit">{t('product.addToCart')}</Button>
        </div>
      </div>
    </div>
  )
}
