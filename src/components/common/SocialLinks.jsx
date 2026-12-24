import { Ghost, Music2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { siteInfo } from '../../data/siteInfo'

export default function SocialLinks({ size = 20, className = '' }) {
  const { t } = useTranslation()
  const link = `grid size-9 place-items-center rounded-lg hover:bg-white/15 ${className}`
  return (
    <div className="flex items-center gap-1">
      <a href={siteInfo.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label={t('social.tiktok')} className={link}><Music2 size={size} aria-hidden="true" /></a>
      <a href={siteInfo.social.snapchat} target="_blank" rel="noopener noreferrer" aria-label={t('social.snapchat')} className={link}><Ghost size={size} aria-hidden="true" /></a>
    </div>
  )
}
