import { Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useCartStore } from '../../store/cartStore'
import { formatPrice, pick } from '../../utils/format'
import ProductImage from '../products/ProductImage'
import QuantitySelector from './QuantitySelector'

export default function CartItem({ product, qty }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const { increase, decrease, removeItem } = useCartStore()
  const name = pick(product, 'name', lang)
  return (
    <li className="flex gap-3 border-b border-line py-4">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg"><ProductImage product={product} alt={name} /></div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold leading-snug">{name}</h3>
          <button type="button" onClick={() => removeItem(product.id)} aria-label={t('cart.removeNamed', { name })} className="grid size-9 shrink-0 place-items-center rounded-lg text-ink-soft hover:bg-brand-soft hover:text-brand">
            <Trash2 size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="flex items-center justify-between gap-2">
          <QuantitySelector qty={qty} onIncrease={() => increase(product.id)} onDecrease={() => decrease(product.id)} />
          <span className="font-black">{formatPrice(product.price * qty, lang)}</span>
        </div>
      </div>
    </li>
  )
}
