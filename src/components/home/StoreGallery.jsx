import { useTranslation } from 'react-i18next'
import { storeImages } from '../../utils/images'
import Container from '../common/Container'
import PhotoPlaceholder from '../common/PhotoPlaceholder'
import SectionTitle from '../common/SectionTitle'

// Photos come from src/assets/images/store/ (first 4 files, sorted by name): 01 storefront, 02 wide interior, 03 shelves, 04 shopping floor.
const shots = [
  { key: 'g1', src: storeImages[0], span: 'sm:col-span-2 sm:row-span-2' },
  { key: 'g2', src: storeImages[1], span: '' },
  { key: 'g3', src: storeImages[2], span: '' },
  { key: 'g4', src: storeImages[3], span: 'sm:col-span-2' },
]

export default function StoreGallery() {
  const { t } = useTranslation()
  return (
    <section className="bg-paper py-14">
      <Container>
        <SectionTitle title={t('home.galleryTitle')} subtitle={t('home.gallerySub')} />
        <div className="grid auto-rows-[10rem] gap-3 sm:grid-cols-4">
          {shots.map((s) => (
            <figure key={s.key} className={`relative overflow-hidden rounded-panel ${s.span}`}>
              <PhotoPlaceholder src={s.src} alt={t(`gallery.${s.key}`)} label={t(`gallery.${s.key}`)} />
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
