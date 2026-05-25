import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import axios from '../util/axios.customize'
import '../styles/search.css'

const defaultPriceRange = { min: 0, max: 1000000 }

function Search() {
  const [user, setUser] = useState(null)
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const keyword = searchParams.get('q') || ''
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [priceRange, setPriceRange] = useState(defaultPriceRange)
  const [sortBy, setSortBy] = useState('newest')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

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
    fetchCategories()
  }, [])

  useEffect(() => {
    setPage(1)
  }, [keyword])

  useEffect(() => {
    fetchProducts()
  }, [keyword, selectedCategory, priceRange, sortBy, page])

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

      if (keyword) {
        params.keyword = keyword
      }

      if (selectedCategory) {
        params.categoryId = selectedCategory
      }

      const endpoint = keyword ? '/v1/api/products/search' : '/v1/api/products'
      const response = await axios.get(endpoint, { params })

      if (response?.EC === 0) {
        setProducts(response?.data || [])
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
    const nextKeyword = e.currentTarget.keyword?.value?.trim()
    navigate(nextKeyword ? `/search?q=${encodeURIComponent(nextKeyword)}` : '/search')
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
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center justify-between gap-4">
              <button onClick={() => navigate('/store')} className="flex items-center gap-3 text-left">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-orange-500 to-rose-500 text-lg font-black text-white shadow-lg shadow-orange-200">
                  S
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-600">Shophub</p>
                  <p className="text-sm text-slate-500">Trang tìm kiếm</p>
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
                name="keyword"
                defaultValue={keyword}
                placeholder="Nhập từ khóa tìm kiếm..."
                className="w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
              <button type="submit" className="rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500">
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
              <button onClick={handleLogout} className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
                Đăng xuất
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
        <section className="rounded-4xl bg-linear-to-br from-slate-950 via-slate-900 to-orange-700 p-8 text-white shadow-[0_24px_70px_rgba(15,23,42,0.2)] sm:p-10">
          <span className="section-label bg-white/10 text-orange-100">Kết quả tìm kiếm</span>
          <h1 className="page-title mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {keyword ? <>Từ khóa: “{keyword}”</> : 'Tìm kiếm và lọc sản phẩm theo nhiều điều kiện'}
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-200 sm:text-base">
            Bộ lọc danh mục, giá và sắp xếp được đẩy xuống API nên bạn có thể kết hợp nhiều điều kiện mà vẫn giữ layout gọn.
          </p>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.6fr]">
          <aside className="rounded-4xl border border-slate-200 bg-white/85 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Bộ lọc</h2>
                <p className="text-sm text-slate-500">Kết hợp nhiều điều kiện</p>
              </div>
              <button onClick={resetFilters} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-orange-50 hover:text-orange-700">
                Xóa
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Danh mục</label>
                <div className="grid gap-2">
                  <button
                    onClick={() => {
                      setSelectedCategory(null)
                      setPage(1)
                    }}
                    className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${selectedCategory === null ? 'border-orange-300 bg-orange-50 text-orange-700' : 'border-slate-200 bg-white text-slate-700 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700'}`}
                  >
                    Tất cả danh mục
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id)
                        setPage(1)
                      }}
                      className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${selectedCategory === category.id ? 'border-orange-300 bg-orange-50 text-orange-700' : 'border-slate-200 bg-white text-slate-700 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700'}`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Khoảng giá</label>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    min="0"
                    value={priceRange.min}
                    onChange={(e) => {
                      setPriceRange((current) => ({ ...current, min: Number(e.target.value) || 0 }))
                      setPage(1)
                    }}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                    placeholder="Từ"
                  />
                  <input
                    type="number"
                    min="0"
                    value={priceRange.max}
                    onChange={(e) => {
                      setPriceRange((current) => ({ ...current, max: Number(e.target.value) || 0 }))
                      setPage(1)
                    }}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                    placeholder="Đến"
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
            </div>
          </aside>

          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-4xl border border-slate-200 bg-white/85 px-5 py-4 shadow-sm">
              <div>
                <p className="text-sm font-semibold text-slate-900">Tìm thấy {loading ? '...' : products.length} sản phẩm</p>
                <p className="text-sm text-slate-500">Trang {page} / {totalPages}</p>
              </div>
              <button onClick={() => navigate('/store')} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700">
                Về cửa hàng
              </button>
            </div>

            {loading ? (
              <div className="flex h-64 items-center justify-center text-slate-500">Đang tải sản phẩm...</div>
            ) : products.length === 0 ? (
              <div className="rounded-4xl border border-slate-200 bg-white p-12 text-center shadow-sm">
                <p className="text-lg font-semibold text-slate-700">Không tìm thấy sản phẩm phù hợp</p>
                <button
                  onClick={resetFilters}
                  className="mt-5 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
                >
                  Thử lại bộ lọc
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    ← Trước
                  </button>

                  <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
                    {page} / {totalPages}
                  </span>

                  <button
                    onClick={() => setPage(Math.min(totalPages, page + 1))}
                    disabled={page === totalPages}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Tiếp →
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default Search
