import { useTranslation } from 'react-i18next'
import { siteInfo } from '../data/siteInfo'
import Button from '../components/common/Button'
import Container from '../components/common/Container'
import PhotoPlaceholder from '../components/common/PhotoPlaceholder'
import { usePageMeta } from '../hooks/usePageMeta'
import { storeImages } from '../utils/images'
import { pick } from '../utils/format'

export default function About() {
  const { t, i18n } = useTranslation()
  usePageMeta(t('meta.aboutTitle'), t('meta.aboutDesc'))
  return (
    <Container className="py-12">
      <h1 className="text-4xl font-black">{t('about.title')}</h1>
      <p className="mt-2 text-2xl font-black text-brand">{siteInfo.nameAr} <span className="text-ink" dir="ltr">— {siteInfo.nameEn}</span></p>
      <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
        <div className="space-y-4 text-lg text-ink-soft">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <p className="font-bold text-ink">{pick(siteInfo, 'address', i18n.language)}</p>
          <Button to="/contact" variant="dark">{t('nav.contact')}</Button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {['a1', 'a2', 'a3', 'a4'].map((k, i) => (
            <div key={k} className="aspect-square overflow-hidden rounded-panel"><PhotoPlaceholder src={storeImages[i]} alt={t(`about.${k}`)} label={t(`about.${k}`)} /></div>
          ))}
        </div>
      </div>
    </Container>
  )
}
