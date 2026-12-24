import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import toast from 'react-hot-toast'
import i18n from '../i18n'
import { getProduct } from '../data/products'
import { pick } from '../utils/format'

// Demo cart only: stores product ids + quantities. No checkout, no payments, no orders.
export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [], // [{ id, qty }]
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      addItem: (id) => {
        const exists = get().items.find((i) => i.id === id)
        set({ items: exists ? get().items.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)) : [...get().items, { id, qty: 1 }] })
        const p = getProduct(id)
        toast.success(i18n.t('cart.added', { name: p ? pick(p, 'name', i18n.language) : '' }))
      },
      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) })
        const p = getProduct(id)
        toast(i18n.t('cart.removed', { name: p ? pick(p, 'name', i18n.language) : '' }), { icon: '🗑️' })
      },
      increase: (id) => set({ items: get().items.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)) }),
      decrease: (id) => {
        const item = get().items.find((i) => i.id === id)
        if (!item) return
        if (item.qty <= 1) return get().removeItem(id)
        set({ items: get().items.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i)) })
      },
      clear: () => set({ items: [] }),
      checkoutDemo: () => toast(i18n.t('cart.demoMessage'), { icon: 'ℹ️', duration: 5000 }),
    }),
    {
      name: 'marginfree-cart',
      partialize: (state) => ({ items: state.items }),
    },
  ),
)

// Derived values (kept outside the store so product edits flow through).
export const selectDetailedItems = (items) =>
  items.map((i) => ({ ...i, product: getProduct(i.id) })).filter((i) => i.product)
export const selectCount = (items) => items.reduce((n, i) => n + i.qty, 0)
export const selectSubtotal = (items) =>
  selectDetailedItems(items).reduce((sum, i) => sum + i.product.price * i.qty, 0)
