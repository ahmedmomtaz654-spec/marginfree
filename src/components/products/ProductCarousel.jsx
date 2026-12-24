import { A11y, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { useTranslation } from 'react-i18next'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import ProductCard from './ProductCard'

export default function ProductCarousel({ items }) {
  const { i18n } = useTranslation()
  const lang = i18n.language
  return (
    // key remounts Swiper so it re-reads the RTL/LTR direction after a language switch
    <Swiper
      key={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} modules={[Navigation, Pagination, A11y]}
      spaceBetween={14} slidesPerView={2} navigation pagination={{ clickable: true }}
      breakpoints={{ 640: { slidesPerView: 3 }, 1024: { slidesPerView: 4 }, 1280: { slidesPerView: 5 } }}
    >
      {items.map((p) => <SwiperSlide key={p.id} className="h-auto!"><ProductCard product={p} /></SwiperSlide>)}
    </Swiper>
  )
}
