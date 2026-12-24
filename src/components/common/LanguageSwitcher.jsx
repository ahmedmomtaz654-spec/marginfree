import { Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function LanguageSwitcher({ className = '' }) {
  const { t, i18n } = useTranslation()
  const next = i18n.language === 'ar' ? 'en' : 'ar'
  return (
    <button
      type="button"
      onClick={() => i18n.changeLanguage(next)}
      aria-label={t('lang.switchLabel')}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 font-bold hover:bg-ink/5 ${className}`}
    >
      <Languages size={20} aria-hidden="true" />
      <span className="hidden sm:inline">{t('lang.switchTo')}</span>
    </button>
  )
}
