import { useTranslation } from 'react-i18next'
import { selectSubtotal, useCartStore } from '../../store/cartStore'
import { formatPrice } from '../../utils/format'
import Button from '../common/Button'
import DemoNotice from '../common/DemoNotice'

export default function CartSummary() {
  const { t, i18n } = useTranslation()
  const items = useCartStore((s) => s.items)
  const checkoutDemo = useCartStore((s) => s.checkoutDemo)
  const subtotal = selectSubtotal(items)
  const lang = i18n.language
  return (
    <div className="space-y-3">
      <dl className="space-y-1">
        <div className="flex justify-between"><dt className="text-ink-soft">{t('cart.subtotal')}</dt><dd className="font-bold">{formatPrice(subtotal, lang)}</dd></div>
        <div className="flex justify-between text-lg"><dt className="font-black">{t('cart.total')}</dt><dd className="font-black">{formatPrice(subtotal, lang)}</dd></div>
      </dl>
      <DemoNotice textKey="cart.demoBanner" />
      <Button size="lg" className="w-full" onClick={checkoutDemo}>{t('cart.checkout')}</Button>
    </div>
  )
}
