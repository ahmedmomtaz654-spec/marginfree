import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { selectDetailedItems, useCartStore } from '../../store/cartStore'
import CartItem from './CartItem'
import CartSummary from './CartSummary'
import EmptyCart from './EmptyCart'

export default function CartDrawer() {
  const { t, i18n } = useTranslation()
  const { items, isOpen, closeCart } = useCartStore()
  const detailed = selectDetailedItems(items)
  const fromX = i18n.language === 'ar' ? '-100%' : '100%'

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === 'Escape' && closeCart()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [isOpen, closeCart])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div className="absolute inset-0 bg-ink/50" onClick={closeCart} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            role="dialog" aria-modal="true" aria-label={t('cart.title')}
            className="absolute end-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            initial={{ x: fromX === '100%' ? '100%' : '-100%' }} animate={{ x: 0 }} exit={{ x: fromX === '100%' ? '100%' : '-100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
          >
            <header className="flex items-center justify-between border-b border-line px-4 py-3">
              <h2 className="text-xl font-black">{t('cart.title')}</h2>
              <button type="button" onClick={closeCart} aria-label={t('common.close')} className="grid size-11 place-items-center rounded-lg hover:bg-ink/5"><X aria-hidden="true" /></button>
            </header>
            {detailed.length === 0 ? (
              <EmptyCart onNavigate={closeCart} />
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto px-4">{detailed.map((i) => <CartItem key={i.id} product={i.product} qty={i.qty} />)}</ul>
                <div className="border-t border-line p-4"><CartSummary /></div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
