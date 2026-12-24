import { Minus, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function QuantitySelector({ qty, onIncrease, onDecrease }) {
  const { t } = useTranslation()
  const b = 'grid size-10 place-items-center hover:bg-ink/5'
  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border-2 border-line" dir="ltr">
      <button type="button" onClick={onDecrease} aria-label={t('cart.decrease')} className={b}><Minus size={16} aria-hidden="true" /></button>
      <span className="w-9 text-center font-bold" aria-live="polite">{qty}</span>
      <button type="button" onClick={onIncrease} aria-label={t('cart.increase')} className={b}><Plus size={16} aria-hidden="true" /></button>
    </div>
  )
}
