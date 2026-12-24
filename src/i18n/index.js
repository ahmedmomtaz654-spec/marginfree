import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import ar from './ar.json'
import en from './en.json'

export function applyDirection(lng) {
  const code = lng && lng.startsWith('en') ? 'en' : 'ar'
  document.documentElement.lang = code
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr'
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { ar: { translation: ar }, en: { translation: en } },
    supportedLngs: ['ar', 'en'],
    fallbackLng: 'ar',
    // Arabic is the default: only a saved choice overrides it (browser language is ignored).
    detection: { order: ['localStorage'], lookupLocalStorage: 'marginfree-lang', caches: ['localStorage'] },
    interpolation: { escapeValue: false },
  })

applyDirection(i18n.language)
i18n.on('languageChanged', applyDirection)

export default i18n
