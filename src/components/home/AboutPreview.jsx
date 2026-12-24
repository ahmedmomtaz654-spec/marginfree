import { useTranslation } from 'react-i18next'
import { storeImages } from '../../utils/images'
import Button from '../common/Button'
import Container from '../common/Container'
import PhotoPlaceholder from '../common/PhotoPlaceholder'

export default function AboutPreview() {
  const { t } = useTranslation()
  return (
    <Container className="grid items-center gap-8 py-14 md:grid-cols-2">
      <div className="aspect-[4/3] overflow-hidden rounded-panel">
        <PhotoPlaceholder src={storeImages[1]} alt={t('photos.storeAlt')} label={t('photos.placeholder')} />
      </div>
      <div>
        <h2 className="text-3xl font-black">{t('home.aboutTitle')}</h2>
        <p className="mb-6 mt-3 text-lg text-ink-soft">{t('home.aboutText')}</p>
        <Button to="/about" variant="dark">{t('home.aboutCta')}</Button>
      </div>
    </Container>
  )
}
