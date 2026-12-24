import { Ghost, Music2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { siteInfo } from '../../data/siteInfo'
import Button from '../common/Button'
import Container from '../common/Container'

export default function SocialSection() {
  const { t } = useTranslation()
  return (
    <Container className="pb-4 text-center">
      <h2 className="text-2xl font-black">{t('home.socialTitle')}</h2>
      <p className="mx-auto mb-5 mt-1 max-w-md text-ink-soft">{t('home.socialSub')}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href={siteInfo.social.tiktok} target="_blank" rel="noopener noreferrer" variant="dark"><Music2 size={18} aria-hidden="true" />{t('social.tiktok')}</Button>
        <Button href={siteInfo.social.snapchat} target="_blank" rel="noopener noreferrer" variant="sun"><Ghost size={18} aria-hidden="true" />{t('social.snapchat')}</Button>
      </div>
    </Container>
  )
}
