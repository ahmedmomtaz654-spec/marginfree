import { useTranslation } from 'react-i18next'
import AboutPreview from '../components/home/AboutPreview'
import CategoriesSection from '../components/home/CategoriesSection'
import FeaturedProducts from '../components/home/FeaturedProducts'
import HeroSection from '../components/home/HeroSection'
import LocationSection from '../components/home/LocationSection'
import OffersSection from '../components/home/OffersSection'
import SocialSection from '../components/home/SocialSection'
import StoreGallery from '../components/home/StoreGallery'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Home() {
  const { t } = useTranslation()
  usePageMeta(t('meta.homeTitle'), t('meta.homeDesc'))
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedProducts />
      <OffersSection />
      <AboutPreview />
      <StoreGallery />
      <LocationSection />
      <SocialSection />
    </>
  )
}
