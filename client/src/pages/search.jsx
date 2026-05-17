import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import axios from '../util/axios.customize'
import '../styles/search.css'

function Search() {
  const [user, setUser] = useState(null)
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  // Filter states
  const keyword = searchParams.get('q') || ''
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000000 })
  const [sortBy, setSortBy] = useState('newest')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('access_token')
    const userData = localStorage.getItem('user')
    
    if (!token || !userData) {
      navigate('/login')
      return
    }
    
    setUser(JSON.parse(userData))
    
    // Fetch categories
    fetchCategories()
  }, [navigate])

  useEffect(() => {
    // Fetch products when filters change
    if (keyword) {
      fetchProducts()
    }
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
      
      let params = {
        page,
        limit: 12
      }

      if (keyword) {
        params.keyword = keyword
      }

      if (selectedCategory) {
        params.categoryId = selectedCategory
      }

      if (priceRange.min || priceRange.max) {
        params.minPrice = priceRange.min
        params.maxPrice = priceRange.max
      }

      let endpoint = keyword ? '/v1/api/products/search' : '/v1/api/products'
      const response = await axios.get(endpoint, { params: { ...params, keyword } })
      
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

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(selectedCategory === categoryId ? null : categoryId)
    setPage(1)
  }

  const handlePriceChange = (min, max) => {
    setPriceRange({ min, max })
    setPage(1)
  }

  const handleSortChange = (sort) => {
    setSortBy(sort)
    setPage(1)
  }

  if (!user) {
    return <div className="text-center py-20">Đang tải...</div>
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <button
              onClick={() => navigate('/store')}
              className="text-gray-600 hover:text-gray-800"
            >
              ← Quay lại cửa hàng
            </button>
            <h1 className="text-2xl font-bold text-gray-800">ShopHub</h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">{user.name}</span>
              <button
                onClick={() => {
                  localStorage.removeItem('access_token')
                  localStorage.removeItem('user')
                  navigate('/login')
                }}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Đăng Xuất
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Results */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            Kết quả tìm kiếm cho: <span className="text-red-600">"{keyword}"</span>
          </h2>
          <p className="text-gray-600 mt-2">
            Tìm thấy {loading ? '...' : products.length} sản phẩm
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">🔍 Bộ Lọc</h3>

              {/* Categories */}
              <div className="mb-6 pb-6 border-b">
                <h4 className="font-semibold text-gray-700 mb-3">Danh Mục</h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat.id} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategory === cat.id}
                        onChange={() => handleCategoryChange(cat.id)}
                        className="w-4 h-4 text-red-500 rounded"
                      />
                      <span className="ml-2 text-gray-700">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6 pb-6 border-b">
                <h4 className="font-semibold text-gray-700 mb-3">Khoảng Giá</h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">Từ (₫)</label>
                    <input
                      type="number"
                      min="0"
                      value={priceRange.min}
                      onChange={(e) => handlePriceChange(parseInt(e.target.value), priceRange.max)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Đến (₫)</label>
                    <input
                      type="number"
                      min="0"
                      value={priceRange.max}
                      onChange={(e) => handlePriceChange(priceRange.min, parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="1000000"
                    />
                  </div>
                </div>
              </div>

              {/* Sort */}
              <div>
                <h4 className="font-semibold text-gray-700 mb-3">Sắp Xếp</h4>
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="newest">Mới Nhất</option>
                  <option value="price-low">Giá Thấp Nhất</option>
                  <option value="price-high">Giá Cao Nhất</option>
                  <option value="best-selling">Bán Chạy Nhất</option>
                  <option value="rating">Đánh Giá Cao</option>
                </select>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => {
                  setSelectedCategory(null)
                  setPriceRange({ min: 0, max: 1000000 })
                  setSortBy('newest')
                  setPage(1)
                }}
                className="w-full mt-4 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg font-semibold transition-colors"
              >
                Xóa Bộ Lọc
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="text-gray-500">Đang tải sản phẩm...</div>
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-500 text-lg mb-4">😢 Không tìm thấy sản phẩm phù hợp</p>
                <button
                  onClick={() => navigate('/store')}
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  Quay lại cửa hàng
                </button>
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50"
                    >
                      ← Trước
                    </button>
                    
                    {/* Page Numbers */}
                    <div className="flex gap-2">
                      {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                        const pageNum = i + 1
                        return (
                          <button
                            key={pageNum}
                            onClick={() => setPage(pageNum)}
                            className={`px-3 py-2 rounded-lg border ${
                              page === pageNum
                                ? 'bg-red-500 text-white border-red-500'
                                : 'border-gray-300 hover:bg-gray-100'
                            }`}
                          >
                            {pageNum}
                          </button>
                        )
                      })}
                      {totalPages > 5 && <span className="px-3 py-2">...</span>}
                    </div>

                    <button
                      onClick={() => setPage(Math.min(totalPages, page + 1))}
                      disabled={page === totalPages}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50"
                    >
                      Tiếp →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Search
