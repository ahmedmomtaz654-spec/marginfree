import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { categories } from '../../data/categories'
import { pick } from '../../utils/format'

export default function ProductFilter({ q, cat, sort, onChange }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const chip = (active) => `shrink-0 rounded-full border-2 px-4 py-1.5 text-sm font-bold transition ${active ? 'border-brand bg-brand text-white' : 'border-line bg-white hover:border-ink'}`

  return (
    <div className="mb-6 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="product-q" className="sr-only">{t('search.label')}</label>
          <Search size={18} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
          <input
            id="product-q" type="search" value={q} onChange={(e) => onChange({ q: e.target.value })}
            placeholder={t('search.placeholder')}
            className="min-h-11 w-full rounded-lg border-2 border-line ps-10 pe-3 outline-none focus:border-ink"
          />
        </div>
        <div>
          <label htmlFor="product-sort" className="sr-only">{t('products.sortLabel')}</label>
          <select id="product-sort" value={sort} onChange={(e) => onChange({ sort: e.target.value })} className="min-h-11 w-full rounded-lg border-2 border-line bg-white px-3 font-semibold sm:w-56">
            <option value="default">{t('products.sort.default')}</option>
            <option value="asc">{t('products.sort.asc')}</option>
            <option value="desc">{t('products.sort.desc')}</option>
          </select>
        </div>
      </div>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label={t('products.categories')}>
        <button type="button" onClick={() => onChange({ cat: 'all' })} aria-pressed={cat === 'all'} className={chip(cat === 'all')}>{t('products.all')}</button>
        {categories.map((c) => (
          <button key={c.id} type="button" onClick={() => onChange({ cat: c.id })} aria-pressed={cat === c.id} className={chip(cat === c.id)}>
            {pick(c, 'name', lang)}
          </button>
        ))}
      </div>
    </div>
  )
}
