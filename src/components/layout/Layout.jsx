import { motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { Outlet, useLocation } from 'react-router'
import CartDrawer from '../cart/CartDrawer'
import ScrollToTop from '../common/ScrollToTop'
import Footer from './Footer'
import Header from './Header'

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-2 focus:top-2 focus:z-[60] focus:rounded-lg focus:bg-sun focus:px-4 focus:py-2 focus:font-bold">Skip to content</a>
      <ScrollToTop />
      <Header />
      <motion.main id="main" key={pathname} className="flex-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
        <Outlet />
      </motion.main>
      <Footer />
      <CartDrawer />
      <Toaster position="bottom-center" toastOptions={{ style: { fontFamily: 'Cairo, sans-serif', fontWeight: 600 } }} />
    </div>
  )
}
