import { AnimatePresence, motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { siteInfo } from '../../data/siteInfo'
import { heroImages } from '../../utils/images'
import { pick } from '../../utils/format'
import Button from '../common/Button'

export default function HeroSection() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (heroImages.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setIndex((i) => (i + 1) % heroImages.length), 6000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden bg-ink text-white">
      <AnimatePresence>
        <motion.img
          key={index} src={heroImages[index]} alt="" fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/70 to-ink/45 sm:ltr:bg-linear-to-r sm:rtl:bg-linear-to-l sm:from-ink/92 sm:via-ink/70 sm:to-ink/15" />

      <div className="container-page py-16">
        <motion.div className="max-w-2xl" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-1 text-sm font-bold text-ink">
            <MapPin size={15} aria-hidden="true" />{pick(siteInfo, 'address', lang)}
          </p>
          <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">{t('hero.title')}</h1>
          <p className="mt-4 max-w-lg text-lg text-white/90">{t('hero.subtitle')}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/products" variant="sun" size="lg">{t('hero.cta')}</Button>
            <Button to="/offers" variant="outline" size="lg" className="!border-white/70 !bg-transparent !text-white hover:!border-white">{t('hero.cta2')}</Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
