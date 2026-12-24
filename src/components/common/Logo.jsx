import logo from '../../assets/logos/logo.png'
import { Link } from 'react-router'
import { siteInfo } from '../../data/siteInfo'

// Logo badge cropped from the store's Grand Opening video (low resolution).
// Replace src/assets/logos/logo.png with the official file (same name) for a sharper result.
export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label={`${siteInfo.nameAr} — ${siteInfo.nameEn}`}>
      <img src={logo} alt="" width="44" height="42" className="h-11 w-auto" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className={`text-xl font-black ${light ? 'text-white' : 'text-brand'}`}>{siteInfo.nameAr}</span>
        <span className={`mt-1 text-[0.7rem] font-extrabold tracking-[0.18em] ${light ? 'text-sun' : 'text-ink'}`} dir="ltr">{siteInfo.nameEn}</span>
      </span>
    </Link>
  )
}
