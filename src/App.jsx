import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/layout/Layout'
import About from './pages/About'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Offers from './pages/Offers'
import ProductDetailsPage from './pages/ProductDetailsPage'
import Products from './pages/Products'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'products', Component: Products },
      { path: 'products/:id', Component: ProductDetailsPage },
      { path: 'offers', Component: Offers },
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
      { path: 'cart', Component: Cart },
      { path: '*', Component: NotFound },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
