import { MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { siteInfo } from '../../data/siteInfo'
import { pick } from '../../utils/format'
import SocialLinks from '../common/SocialLinks'

export default function TopBar() {
  const { t, i18n } = useTranslation()
  return (
    <div className="bg-ink text-sm text-white">
      <div className="container-page flex min-h-10 items-center justify-between gap-3">
        <p className="flex items-center gap-1.5"><MapPin size={15} className="text-sun" aria-hidden="true" />
          <span>{pick(siteInfo, 'address', i18n.language)}</span>
        </p>
        <p className="hidden font-semibold text-sun md:block">{t('demo.banner')}</p>
        <SocialLinks size={16} className="text-white" />
      </div>
    </div>
  )
}
