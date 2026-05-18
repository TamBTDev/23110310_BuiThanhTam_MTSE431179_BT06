import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import axios from '../util/axios.customize'

function PagedProductCarousel({ title, subtitle, endpoint, pageSize = 5, topLimit = 10, actionHref, actionLabel = 'Xem tất cả' }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    setPage(1)
  }, [endpoint])

  useEffect(() => {
    fetchProducts()
  }, [endpoint, page, pageSize, topLimit])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await axios.get(endpoint, {
        params: {
          page,
          limit: pageSize,
          topLimit
        }
      })

      if (response?.EC === 0) {
        setProducts(response?.data || [])
        setTotalPages(response?.totalPages || 1)
      }
    } catch (error) {
      console.error('Error fetching paged products:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section className="py-8 sm:py-10">
        <div className="mx-auto flex h-64 max-w-7xl items-center justify-center px-4 text-slate-500">
          Đang tải...
        </div>
      </section>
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

        <div className="rounded-4xl border border-slate-200 bg-white/85 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <div className="text-sm text-slate-500">
              Trang <strong className="text-slate-900">{page}</strong> / <strong className="text-slate-900">{totalPages}</strong>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                ←
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                <button
                  key={pageNumber}
                  onClick={() => setPage(pageNumber)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    page === pageNumber
                      ? 'bg-orange-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700'
                  }`}
                >
                  {pageNumber}
                </button>
              ))}

              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PagedProductCarousel
