import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import axios from '../util/axios.customize'

function ProductCarousel({ title, subtitle, endpoint, limit = 8, actionHref, actionLabel = 'Xem tất cả' }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const carouselId = title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  useEffect(() => {
    fetchProducts()
  }, [endpoint])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${endpoint}?limit=${limit}`)
      if (response?.EC === 0) {
        setProducts(response?.data || [])
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const scroll = (direction) => {
    const container = document.getElementById(`carousel-${carouselId}`)
    if (!container) {
      return
    }

    const scrollAmount = 320
    container.scrollLeft += direction === 'left' ? -scrollAmount : scrollAmount
  }

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-slate-500">
        Đang tải...
      </div>
    )
  }

  if (products.length === 0) {
    return null
  }

  return (
    <section className="py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="section-label">Bộ sưu tập</span>
            <h2 className="section-title mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h2>
            {subtitle && <p className="mt-2 max-w-2xl text-sm text-slate-500 sm:text-base">{subtitle}</p>}
          </div>

          {actionHref && (
            <a
              href={actionHref}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700"
            >
              {actionLabel} →
            </a>
          )}
        </div>

        <div className="relative rounded-4xl border border-slate-200 bg-white/80 p-4 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur">
          <div
            id={`carousel-${carouselId}`}
            className="scrollbar-hidden overflow-x-auto py-2"
            style={{ scrollBehavior: 'smooth' }}
          >
            <div className="flex gap-4 pb-4 sm:gap-6">
              {products.map((product) => (
                <div key={product.id} className="w-64 shrink-0 sm:w-72">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => scroll('left')}
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-slate-200 bg-white p-3 text-slate-700 shadow-lg transition hover:bg-orange-50 hover:text-orange-700"
          >
            ←
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-slate-200 bg-white p-3 text-slate-700 shadow-lg transition hover:bg-orange-50 hover:text-orange-700"
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}

export default ProductCarousel
