import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import Container from '../components/common/Container'
import DemoNotice from '../components/common/DemoNotice'
import SectionTitle from '../components/common/SectionTitle'
import ProductGrid from '../components/products/ProductGrid'
import { offerBanners } from '../data/offers'
import { products } from '../data/products'
import { usePageMeta } from '../hooks/usePageMeta'
import { pick } from '../utils/format'

export default function Offers() {
  const { t, i18n } = useTranslation()
  usePageMeta(t('meta.offersTitle'), t('meta.offersDesc'))
  const items = products.filter((p) => p.offer)
  return (
    <>
      <section className="bg-sun">
        <Container className="py-12">
          <h1 className="text-4xl font-black sm:text-5xl">{t('offers.title')}</h1>
          <p className="mt-2 max-w-xl text-lg">{t('offers.subtitle')}</p>
        </Container>
      </section>
      <Container className="py-10">
        <DemoNotice textKey="offers.demo" className="mb-8" />
        <ul className="mb-12 grid gap-4 md:grid-cols-3">
          {offerBanners.map((b) => (
            <li key={b.id}>
              <Link to={`/products?cat=${b.category}`} className="block h-full rounded-panel bg-brand p-5 text-white transition hover:-translate-y-1 hover:shadow-lift">
                <h2 className="text-xl font-black">{pick(b, 'title', i18n.language)}</h2>
                <p className="mt-1 text-white/85">{pick(b, 'text', i18n.language)}</p>
              </Link>
            </li>
          ))}
        </ul>
        <SectionTitle title={t('offers.productsTitle')} />
        <ProductGrid items={items} />
      </Container>
    </>
  )
}
