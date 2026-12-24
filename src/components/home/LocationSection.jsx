import { MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { siteInfo } from '../../data/siteInfo'
import { pick } from '../../utils/format'
import Button from '../common/Button'
import Container from '../common/Container'

export default function LocationSection() {
  const { t, i18n } = useTranslation()
  return (
    <Container className="py-14">
      <div className="flex flex-col items-start justify-between gap-6 rounded-panel bg-ink p-6 text-white sm:p-10 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-black">{t('home.locationTitle')}</h2>
          <p className="mt-4 flex items-start gap-2 text-lg"><MapPin className="mt-1 shrink-0 text-sun" aria-hidden="true" />
            <span>{pick(siteInfo, 'address', i18n.language)}<br />{pick(siteInfo, 'city', i18n.language)}</span></p>
        </div>
        <Button to="/contact" variant="sun" size="lg">{t('nav.contact')}</Button>
      </div>
    </Container>
  )
}
