import { useTranslation } from 'react-i18next'
import { products } from '../../data/products'
import Button from '../common/Button'
import Container from '../common/Container'
import DemoNotice from '../common/DemoNotice'
import SectionTitle from '../common/SectionTitle'
import ProductCarousel from '../products/ProductCarousel'

export default function FeaturedProducts() {
  const { t } = useTranslation()
  const items = products.filter((p) => p.featured)
  return (
    <Container className="py-10">
      <SectionTitle title={t('home.featuredTitle')} subtitle={t('home.featuredSub')} action={<Button to="/products" variant="outline" size="sm">{t('common.viewAll')}</Button>} />
      <DemoNotice className="mb-5" />
      <ProductCarousel items={items} />
    </Container>
  )
}
