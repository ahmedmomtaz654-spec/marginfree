// Drop image files into these folders and they appear automatically (no code changes):
//   src/assets/images/store/       -> store gallery + About section (sorted by file name)
//   src/assets/images/products/    -> named by product id, e.g. 12.jpg (own photo for that product)
//   src/assets/images/categories/  -> named by category id, e.g. toys.jpg (tiles + fallback for products)
//   src/assets/images/hero/        -> homepage background slideshow (sorted by file name)
const store = import.meta.glob('../assets/images/store/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' })
const productFiles = import.meta.glob('../assets/images/products/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' })
const categoryFiles = import.meta.glob('../assets/images/categories/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' })
const heroFiles = import.meta.glob('../assets/images/hero/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' })

const sorted = (files) => Object.entries(files).sort(([a], [b]) => a.localeCompare(b)).map(([, url]) => url)
const byName = (files) => Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, ''), url]))

export const storeImages = sorted(store)
export const heroImages = sorted(heroFiles)
const productMap = byName(productFiles)
const categoryMap = byName(categoryFiles)

export const getProductImage = (id) => productMap[String(id)] || null
export const getCategoryImage = (id) => categoryMap[id] || null
