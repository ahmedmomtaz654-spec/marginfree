import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { siteInfo } from '../../data/siteInfo'
import { pick } from '../../utils/format'
import Logo from '../common/Logo'
import SocialLinks from '../common/SocialLinks'
import { navItems } from '../../data/navItems'

export default function Footer() {
  const { t, i18n } = useTranslation()
  return (
    <footer className="mt-20 bg-ink text-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div className="space-y-4">
          <Logo light />
          <p className="max-w-xs text-white/75">{t('footer.about')}</p>
          <SocialLinks className="text-white" />
        </div>
        <nav aria-label={t('footer.links')}>
          <h2 className="mb-3 font-black text-sun">{t('footer.links')}</h2>
          <ul className="space-y-2">{navItems.map((n) => <li key={n.to}><Link to={n.to} className="text-white/80 hover:text-white">{t(n.key)}</Link></li>)}
            <li><Link to="/cart" className="text-white/80 hover:text-white">{t('nav.cart')}</Link></li></ul>
        </nav>
        <div>
          <h2 className="mb-3 font-black text-sun">{t('footer.visit')}</h2>
          <p className="text-white/80">{pick(siteInfo, 'address', i18n.language)}</p>
          <p className="text-white/80">{pick(siteInfo, 'city', i18n.language)}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4">
        <p className="container-page text-sm text-white/70">{t('demo.footer')}</p>
        <p className="container-page mt-1 text-sm text-white/50">© {new Date().getFullYear()} {pick(siteInfo, 'name', i18n.language)}</p>
      </div>
    </footer>
  )
}
