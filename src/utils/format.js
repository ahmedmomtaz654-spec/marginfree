import { siteInfo } from '../data/siteInfo'

// Western digits in both languages (common in Saudi retail); change locale for Arabic-Indic digits.
export function formatPrice(value, lang = 'ar') {
  const n = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)
  return lang === 'ar' ? `${n} ${siteInfo.currencyAr}` : `${n} ${siteInfo.currencyEn}`
}

// Pick the Arabic or English field: pick(obj, 'name', lang) -> obj.nameAr / obj.nameEn
export const pick = (obj, base, lang) => obj[`${base}${lang === 'ar' ? 'Ar' : 'En'}`]
