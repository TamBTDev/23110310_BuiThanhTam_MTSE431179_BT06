import { useEffect, useState, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import axios from '../util/axios.customize'
import '../styles/store.css'

const defaultPriceRange = { min: 0, max: 1000000 }

function Store() {
  const [user, setUser] = useState(null)
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const [selectedCategory, setSelectedCategory] = useState(null)
  const [priceRange, setPriceRange] = useState(defaultPriceRange)
  const [sortBy, setSortBy] = useState('newest')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const sentinelRef = useRef(null)

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    const userData = localStorage.getItem('user')

    if (!token || !userData) {
      navigate('/login')
      return
    }

    setUser(JSON.parse(userData))
  }, [navigate])

  useEffect(() => {
    const categoryParam = searchParams.get('category')
    if (categoryParam) {
      setSelectedCategory(Number(categoryParam))
    }
  }, [searchParams])

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [selectedCategory, priceRange, sortBy, page])

  // Infinite scroll: observe sentinel and load next page
  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !loading && page < totalPages) {
            setPage((p) => p + 1)
          }
        })
      },
      { root: null, rootMargin: '400px', threshold: 0 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [loading, page, totalPages])

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/v1/api/categories')
      if (response?.EC === 0) {
        setCategories(response?.data || [])
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const fetchProducts = async () => {
    try {
      setLoading(true)

      const params = {
        page,
        limit: 12,
        minPrice: priceRange.min,
        maxPrice: priceRange.max,
        sortBy
      }

      if (selectedCategory) {
        params.categoryId = selectedCategory
      }

      const response = await axios.get('/v1/api/products', { params })

      if (response?.EC === 0) {
        const incoming = response?.data || []
        setProducts((prev) => (page === 1 ? incoming : [...prev, ...incoming]))
        setTotalPages(response?.totalPages || 1)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const keyword = e.currentTarget.search?.value?.trim()
    if (keyword) {
      navigate(`/search?q=${encodeURIComponent(keyword)}`)
    }
  }

  const resetFilters = () => {
    setSelectedCategory(null)
    setPriceRange(defaultPriceRange)
    setSortBy('newest')
    setPage(1)
  }

  if (!user) {
    return <div className="flex min-h-screen items-center justify-center text-slate-500">Đang tải...</div>
  }

  return (
    <div className="app-shell">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4">
            <button onClick={() => navigate('/')} className="flex items-center gap-3 text-left">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-orange-500 to-rose-500 text-lg font-black text-white shadow-lg shadow-orange-200">
                S
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-600">Shophub</p>
                <p className="text-sm text-slate-500">Cửa hàng tổng hợp</p>
              </div>
            </button>

            <button
              onClick={handleLogout}
              className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 lg:hidden"
            >
              Đăng xuất
            </button>
          </div>

          <form onSubmit={handleSearch} className="flex flex-1 gap-2 lg:max-w-xl">
            <input
              type="text"
              name="search"
              placeholder="Tìm sản phẩm, thương hiệu, danh mục..."
              className="w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
            <button
              type="submit"
              className="rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
            >
              Tìm
            </button>
          </form>

          <div className="hidden items-center gap-3 lg:flex">
            <span className="text-sm text-slate-600">Xin chào, <strong>{user.name}</strong></span>
            <button
              onClick={() => navigate('/cart')}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700"
            >
              Giỏ hàng
            </button>
            <button
              onClick={() => navigate('/orders')}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700"
            >
              Đơn hàng
            </button>
            <button
              onClick={() => navigate('/profile')}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700"
            >
              Hồ sơ
            </button>
            <button
              onClick={handleLogout}
              className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-4xl bg-linear-to-br from-slate-950 via-slate-900 to-orange-700 p-8 text-white shadow-[0_24px_70px_rgba(15,23,42,0.2)] sm:p-10">
              <span className="section-label bg-white/10 text-orange-100">Cửa hàng</span>
              <h1 className="page-title mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Danh sách sản phẩm được sắp xếp rõ hơn để bạn lọc nhanh, xem nhanh và mua nhanh.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
                Mỗi bộ lọc đều hoạt động trực tiếp trên API, nên bạn có thể lọc theo danh mục, giá và thứ tự hiển thị mà không bị rối giao diện.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
                <button onClick={() => navigate('/search')} className="rounded-full bg-white px-5 py-3 text-slate-950 transition hover:bg-orange-50">
                  Sang trang tìm kiếm
                </button>
                <button onClick={() => navigate('/')} className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-white transition hover:bg-white hover:text-slate-950">
                  Về trang chủ
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {[
                ['Khuyến mãi', 'Hiển thị riêng trên trang chủ'],
                ['Mới nhất', 'Theo thứ tự tạo mới'],
                ['Bán chạy', 'Sắp xếp theo số lượng bán']
              ].map(([label, text]) => (
                <div key={label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">{label}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-4">
          <div className="rounded-4xl border border-slate-200 bg-white/85 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur">
            <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr_1fr_0.9fr_auto] lg:items-end">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Danh mục</label>
                <select
                  value={selectedCategory || ''}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value ? Number(e.target.value) : null)
                    setPage(1)
                  }}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                >
                  <option value="">Tất cả danh mục</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Giá từ</label>
                  <input
                    type="number"
                    min="0"
                    value={priceRange.min}
                    onChange={(e) => {
                      setPriceRange((current) => ({ ...current, min: Number(e.target.value) || 0 }))
                      setPage(1)
                    }}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Đến</label>
                  <input
                    type="number"
                    min="0"
                    value={priceRange.max}
                    onChange={(e) => {
                      setPriceRange((current) => ({ ...current, max: Number(e.target.value) || 0 }))
                      setPage(1)
                    }}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Sắp xếp</label>
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value)
                    setPage(1)
                  }}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                >
                  <option value="newest">Mới nhất</option>
                  <option value="price-low">Giá thấp nhất</option>
                  <option value="price-high">Giá cao nhất</option>
                  <option value="best-selling">Bán chạy nhất</option>
                  <option value="rating">Đánh giá cao</option>
                </select>
              </div>

              <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">{products.length} sản phẩm trên trang</p>
                <p className="mt-1">Trang {page} / {totalPages}</p>
              </div>

              <button
                onClick={resetFilters}
                className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Đặt lại
              </button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8">
              {products.length === 0 && loading ? (
            <div className="flex h-64 items-center justify-center text-slate-500">Đang tải sản phẩm...</div>
          ) : products.length === 0 ? (
            <div className="rounded-4xl border border-slate-200 bg-white p-12 text-center shadow-sm">
              <p className="text-lg font-semibold text-slate-700">Không tìm thấy sản phẩm phù hợp</p>
              <button
                onClick={resetFilters}
                className="mt-5 rounded-full border border-orange-200 bg-orange-50 px-6 py-3 text-sm font-semibold text-orange-700 transition hover:bg-orange-500 hover:text-white"
              >
                Xóa bộ lọc
              </button>
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    {/* Pagination controls kept as fallback */}
                    <button
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      ← Trước
                    </button>
                    <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
                      Trang {page} / {totalPages}
                    </span>
                    <button
                      onClick={() => setPage(Math.min(totalPages, page + 1))}
                      disabled={page === totalPages}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Tiếp →
                    </button>
                  </div>

                  {/* Sentinel for infinite scroll */}
                  <div ref={sentinelRef} className="h-8" />

                  {loading && (
                    <div className="mt-4 flex items-center justify-center text-slate-500">Đang tải thêm...</div>
                  )}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default Store
