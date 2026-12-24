import { useTranslation } from 'react-i18next'

const styles = { new: 'bg-ink text-white', hot: 'bg-brand text-white', offer: 'bg-sun text-ink' }

export default function ProductBadge({ type }) {
  const { t } = useTranslation()
  if (!type) return null
  return <span className={`rounded-tag px-2 py-0.5 text-xs font-extrabold ${styles[type]}`}>{t(`badge.${type}`)}</span>
}
