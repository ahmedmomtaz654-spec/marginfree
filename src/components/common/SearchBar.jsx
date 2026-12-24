import { Search } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'

export default function SearchBar({ className = '', onDone }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [q, setQ] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const v = q.trim()
    navigate(v ? `/products?q=${encodeURIComponent(v)}` : '/products')
    setQ('')
    onDone?.()
  }

  return (
    <form role="search" onSubmit={submit} className={`flex overflow-hidden rounded-lg border-2 border-ink/15 bg-white focus-within:border-ink ${className}`}>
      <label htmlFor="site-search" className="sr-only">{t('search.label')}</label>
      <input
        id="site-search" type="search" value={q} onChange={(e) => setQ(e.target.value)}
        placeholder={t('search.placeholder')}
        className="min-h-11 w-full min-w-0 bg-transparent px-4 outline-none"
      />
      <button type="submit" aria-label={t('search.submit')} className="grid w-12 shrink-0 place-items-center bg-brand text-white hover:bg-brand-dark">
        <Search size={20} aria-hidden="true" />
      </button>
    </form>
  )
}
