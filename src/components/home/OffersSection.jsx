import { useTranslation } from 'react-i18next'
import { products } from '../../data/products'
import Button from '../common/Button'
import Container from '../common/Container'
import SectionTitle from '../common/SectionTitle'
import ProductCarousel from '../products/ProductCarousel'

export default function OffersSection() {
  const { t } = useTranslation()
  const items = products.filter((p) => p.offer)
  return (
    <section className="bg-sun-soft py-14">
      <Container>
        <SectionTitle title={t('home.offersTitle')} subtitle={t('home.offersSub')} action={<Button to="/offers" variant="dark" size="sm">{t('common.viewAll')}</Button>} />
        <ProductCarousel items={items} />
      </Container>
    </section>
  )
}
