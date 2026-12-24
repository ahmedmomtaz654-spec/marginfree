import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'
import Container from '../components/common/Container'
import DemoNotice from '../components/common/DemoNotice'
import ProductFilter from '../components/products/ProductFilter'
import ProductGrid from '../components/products/ProductGrid'
import { products } from '../data/products'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Products() {
  const { t } = useTranslation()
  usePageMeta(t('meta.productsTitle'), t('meta.productsDesc'))
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const cat = params.get('cat') || 'all'
  const sort = params.get('sort') || 'default'

  const update = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => (v && v !== 'all' && v !== 'default' ? next.set(k, v) : next.delete(k)))
    setParams(next, { replace: true })
  }

  const items = useMemo(() => {
    const term = q.trim().toLowerCase()
    let list = products.filter((p) => (cat === 'all' || p.category === cat) &&
      (!term || p.nameAr.includes(term) || p.nameEn.toLowerCase().includes(term)))
    if (sort === 'asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price)
    return list
  }, [q, cat, sort])

  return (
    <Container className="py-10">
      <h1 className="mb-2 text-3xl font-black">{t('products.title')}</h1>
      <DemoNotice className="mb-2" />
      <p className="mb-6 text-sm text-ink-soft">{t('demo.photos')}</p>
      <ProductFilter q={q} cat={cat} sort={sort} onChange={update} />
      <p className="mb-4 text-sm font-semibold text-ink-soft" aria-live="polite">{t('products.count', { count: items.length })}</p>
      <ProductGrid items={items} />
    </Container>
  )
}
