import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router'
import { navItems } from '../../data/navItems'


export default function Navbar() {
  const { t } = useTranslation()
  return (
    <nav aria-label={t('nav.label')} className="hidden border-t border-line lg:block">
      <ul className="container-page flex gap-1">
        {navItems.map((n) => (
          <li key={n.to}>
            <NavLink to={n.to} end={n.end} className={({ isActive }) => `block px-4 py-3 font-bold transition hover:text-brand ${isActive ? 'border-b-4 border-brand text-brand' : 'border-b-4 border-transparent'}`}>
              {t(n.key)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
