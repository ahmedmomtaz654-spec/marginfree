import { useTranslation } from 'react-i18next'
import CartItem from '../components/cart/CartItem'
import CartSummary from '../components/cart/CartSummary'
import EmptyCart from '../components/cart/EmptyCart'
import Container from '../components/common/Container'
import { usePageMeta } from '../hooks/usePageMeta'
import { selectDetailedItems, useCartStore } from '../store/cartStore'

export default function Cart() {
  const { t } = useTranslation()
  usePageMeta(t('meta.cartTitle'), t('meta.cartDesc'))
  const items = useCartStore((s) => s.items)
  const clear = useCartStore((s) => s.clear)
  const detailed = selectDetailedItems(items)
  return (
    <Container className="py-10">
      <h1 className="mb-6 text-3xl font-black">{t('cart.title')}</h1>
      {detailed.length === 0 ? <EmptyCart /> : (
        <div className="grid items-start gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ul>{detailed.map((i) => <CartItem key={i.id} product={i.product} qty={i.qty} />)}</ul>
            <button type="button" onClick={clear} className="mt-4 font-bold text-brand hover:underline">{t('cart.clear')}</button>
          </div>
          <div className="rounded-panel border border-line p-5 lg:sticky lg:top-40"><CartSummary /></div>
        </div>
      )}
    </Container>
  )
}
