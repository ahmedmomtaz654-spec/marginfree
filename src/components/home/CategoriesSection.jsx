import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { categories } from '../../data/categories'
import { getCategoryImage } from '../../utils/images'
import { pick } from '../../utils/format'
import Container from '../common/Container'
import SectionTitle from '../common/SectionTitle'

export default function CategoriesSection() {
  const { t, i18n } = useTranslation()
  return (
    <Container className="py-14">
      <SectionTitle title={t('home.categoriesTitle')} subtitle={t('home.categoriesSub')} />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((c) => (
          <li key={c.id}>
            <Link to={`/products?cat=${c.id}`} className="group relative block aspect-[4/3] overflow-hidden rounded-panel bg-ink">
              <img src={getCategoryImage(c.id)} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-3 pt-10 text-lg font-black text-white">
                {pick(c, 'name', i18n.language)}
              </span>
            </Link>
          </li>
        ))}
        <li>
          <Link to="/products" className="grid aspect-[4/3] place-items-center rounded-panel bg-brand p-3 text-center text-xl font-black text-white transition hover:bg-brand-dark">
            {t('products.all')} · {t('nav.products')}
          </Link>
        </li>
      </ul>
    </Container>
  )
}
