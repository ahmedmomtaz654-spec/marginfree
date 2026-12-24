import { Ghost, MapPin, Music2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { siteInfo } from '../data/siteInfo'
import Container from '../components/common/Container'
import { usePageMeta } from '../hooks/usePageMeta'
import { pick } from '../utils/format'

export default function Contact() {
  const { t, i18n } = useTranslation()
  usePageMeta(t('meta.contactTitle'), t('meta.contactDesc'))
  const card = 'flex flex-col gap-3 rounded-panel p-6 transition hover:-translate-y-1 hover:shadow-lift'
  return (
    <Container className="py-12">
      <h1 className="text-4xl font-black">{t('contact.title')}</h1>
      <p className="mt-2 max-w-xl text-lg text-ink-soft">{t('contact.intro')}</p>

      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        <li>
          <a href={siteInfo.social.tiktok} target="_blank" rel="noopener noreferrer" className={`${card} h-full bg-ink text-white`}>
            <Music2 size={36} className="text-sun" aria-hidden="true" />
            <span className="text-2xl font-black">{t('social.tiktok')}</span>
            <span dir="ltr" className="text-start text-white/80">@marginfree.tabuk</span>
            <span className="mt-2 font-bold text-sun">{t('contact.openProfile')}</span>
          </a>
        </li>
        <li>
          <a href={siteInfo.social.snapchat} target="_blank" rel="noopener noreferrer" className={`${card} h-full bg-sun text-ink`}>
            <Ghost size={36} aria-hidden="true" />
            <span className="text-2xl font-black">{t('social.snapchat')}</span>
            <span className="text-ink/80">{t('contact.snapText')}</span>
            <span className="mt-2 font-bold text-brand">{t('contact.openProfile')}</span>
          </a>
        </li>
      </ul>

      <section className="mt-6 flex items-start gap-3 rounded-panel border border-line p-6">
        <MapPin className="mt-1 shrink-0 text-brand" aria-hidden="true" />
        <div>
          <h2 className="text-xl font-black">{t('contact.address')}</h2>
          <p className="text-lg">{pick(siteInfo, 'address', i18n.language)}</p>
          <p className="text-ink-soft">{pick(siteInfo, 'city', i18n.language)}</p>
        </div>
      </section>
    </Container>
  )
}
