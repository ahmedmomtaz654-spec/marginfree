import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router'
import Container from '../components/common/Container'
import SectionTitle from '../components/common/SectionTitle'
import ProductDetails from '../components/products/ProductDetails'
import ProductGrid from '../components/products/ProductGrid'
import Button from '../components/common/Button'
import { getProduct, products } from '../data/products'
import { usePageMeta } from '../hooks/usePageMeta'
import { pick } from '../utils/format'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const product = getProduct(id)
  usePageMeta(product ? `${pick(product, 'name', i18n.language)} — ${t('brand')}` : t('meta.notFoundTitle'), product ? pick(product, 'description', i18n.language) : undefined)

  if (!product) {
    return (
      <Container className="py-20 text-center">
        <h1 className="mb-4 text-3xl font-black">{t('product.notFound')}</h1>
        <Button to="/products">{t('product.back')}</Button>
      </Container>
    )
  }
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  return (
    <Container className="py-10">
      <ProductDetails product={product} />
      {related.length > 0 && (
        <div className="mt-14">
          <SectionTitle title={t('product.related')} />
          <ProductGrid items={related} />
        </div>
      )}
    </Container>
  )
}
