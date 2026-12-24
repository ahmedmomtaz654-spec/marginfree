import { Info } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function DemoNotice({ textKey = 'demo.prices', className = '' }) {
  const { t } = useTranslation()
  return (
    <p role="note" className={`flex items-start gap-2 rounded-lg bg-sun-soft px-3 py-2 text-sm font-semibold text-ink ${className}`}>
      <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{t(textKey)}</span>
    </p>
  )
}
