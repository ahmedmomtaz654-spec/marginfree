import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router'
import LanguageSwitcher from '../common/LanguageSwitcher'
import Logo from '../common/Logo'
import SearchBar from '../common/SearchBar'
import { navItems } from '../../data/navItems'

export default function MobileMenu({ open, onClose }) {
  const { t, i18n } = useTranslation()
  const x = i18n.language === 'ar' ? '100%' : '-100%'

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div className="absolute inset-0 bg-ink/50" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div
            role="dialog" aria-modal="true" aria-label={t('nav.menu')}
            className="absolute start-0 top-0 flex h-full w-80 max-w-[85vw] flex-col gap-5 bg-white p-4"
            initial={{ x }} animate={{ x: 0 }} exit={{ x }} transition={{ type: 'tween', duration: 0.25 }}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button type="button" onClick={onClose} aria-label={t('common.close')} className="grid size-11 place-items-center rounded-lg hover:bg-ink/5"><X aria-hidden="true" /></button>
            </div>
            <SearchBar onDone={onClose} />
            <nav aria-label={t('nav.label')}>
              <ul className="space-y-1">
                {navItems.map((n) => (
                  <li key={n.to}>
                    <NavLink to={n.to} end={n.end} onClick={onClose} className={({ isActive }) => `block rounded-lg px-4 py-3 text-lg font-bold ${isActive ? 'bg-brand-soft text-brand' : 'hover:bg-paper'}`}>{t(n.key)}</NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <LanguageSwitcher className="mt-auto justify-start border-2 border-line" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
