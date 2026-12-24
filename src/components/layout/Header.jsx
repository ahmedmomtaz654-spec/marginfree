import { Menu, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { selectCount, useCartStore } from '../../store/cartStore'
import LanguageSwitcher from '../common/LanguageSwitcher'
import Logo from '../common/Logo'
import SearchBar from '../common/SearchBar'
import MobileMenu from './MobileMenu'
import Navbar from './Navbar'
import TopBar from './TopBar'

export default function Header() {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const count = useCartStore((s) => selectCount(s.items))
  const openCart = useCartStore((s) => s.openCart)

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <TopBar />
      <div className="container-page flex min-h-16 items-center gap-3 py-2">
        <button type="button" onClick={() => setMenuOpen(true)} aria-label={t('nav.menu')} className="grid size-11 place-items-center rounded-lg hover:bg-ink/5 lg:hidden"><Menu aria-hidden="true" /></button>
        <Logo />
        <SearchBar className="mx-4 hidden max-w-xl flex-1 md:flex" />
        <div className="ms-auto flex items-center gap-1">
          <LanguageSwitcher />
          <button type="button" onClick={openCart} aria-label={t('cart.openLabel', { count })} className="relative grid size-11 place-items-center rounded-lg bg-ink text-white hover:bg-ink/90">
            <ShoppingCart size={22} aria-hidden="true" />
            {count > 0 && <span className="absolute -end-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-black">{count}</span>}
          </button>
        </div>
      </div>
      <Navbar />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
