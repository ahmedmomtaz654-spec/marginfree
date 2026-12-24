import { ShoppingBasket } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import Button from '../common/Button'

export default function EmptyCart({ onNavigate }) {
  const { t } = useTranslation()
  return (
    <div className="grid place-items-center px-6 py-16 text-center">
      <ShoppingBasket size={56} className="mb-4 text-ink/30" aria-hidden="true" />
      <p className="text-xl font-black">{t('cart.emptyTitle')}</p>
      <p className="mb-5 mt-1 text-ink-soft">{t('cart.emptyText')}</p>
      <Button to="/products" onClick={onNavigate}>{t('cart.browse')}</Button>
    </div>
  )
}
