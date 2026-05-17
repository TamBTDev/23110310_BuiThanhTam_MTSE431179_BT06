import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import ProductCarousel from '../components/ProductCarousel'
import axios from '../util/axios.customize'
import '../styles/store.css'

function Store() {
  const [user, setUser] = useState(null)
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000000 })
  const [sortBy, setSortBy] = useState('newest')
  const [page, setPage] = useState(1)

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('access_token')
    const userData = localStorage.getItem('user')
    
    if (!token || !userData) {
      navigate('/login')
      return
    }
    
    setUser(JSON.parse(userData))
    
    // Fetch categories and products
    fetchCategories()
    fetchProducts()
  }, [navigate])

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
        limit: 12,
        minPrice: priceRange.min,
        maxPrice: priceRange.max
      }

      if (selectedCategory) {
        params.categoryId = selectedCategory
      }

      const response = await axios.get('/v1/api/products', { params })
      
      if (response?.EC === 0) {
        setProducts(response?.data || [])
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

  const handleSearch = (e) => {
    e.preventDefault()
    const keyword = e.target.search?.value
    if (keyword) {
      navigate(`/search?q=${keyword}`)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [selectedCategory, priceRange, page])

  if (!user) {
    return <div className="text-center py-20">Đang tải...</div>
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-gray-800">ShopHub</h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">Xin chào, <strong>{user.name}</strong></span>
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

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              name="search"
              placeholder="Tìm kiếm sản phẩm..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
            />
            <button
              type="submit"
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Tìm
            </button>
          </form>
        </div>
      </header>

      {/* Banner */}
      <section className="bg-gradient-to-r from-red-500 to-red-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-2">Chào mừng đến ShopHub</h2>
          <p className="text-lg opacity-90">Khám phá hàng ngàn sản phẩm chất lượng cao</p>
        </div>
      </section>

      {/* Carousels */}
      <ProductCarousel title="Sản Phẩm Khuyến Mãi" endpoint="/v1/api/products/promoted" />
      <ProductCarousel title="Sản Phẩm Mới Nhất" endpoint="/v1/api/products/new" />
      <ProductCarousel title="Bán Chạy Nhất" endpoint="/v1/api/products/bestsellers" />

      {/* Filters Section */}
      <section className="py-8 bg-white border-b sticky top-[73px] z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="text-xl font-bold text-gray-800 whitespace-nowrap">Tất Cả Sản Phẩm</h2>
            
            <div className="flex flex-wrap flex-1 justify-end items-center gap-4 overflow-x-auto w-full">
              {/* Categories Filter */}
              <div className="min-w-[150px]">
                <select
                  value={selectedCategory || ''}
                  onChange={(e) => handleCategoryChange(e.target.value ? parseInt(e.target.value) : null)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 text-sm rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                >
                  <option value="">Tất cả danh mục</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Min Price Filter */}
              <div className="flex items-center gap-2 min-w-[170px]">
                <span className="text-sm text-gray-500">Từ</span>
                <input
                  type="number"
                  min="0"
                  placeholder="0₫"
                  value={priceRange.min === 0 ? '' : priceRange.min}
                  onChange={(e) => handlePriceChange(parseInt(e.target.value) || 0, priceRange.max)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 text-sm rounded-lg focus:ring-2 focus:ring-red-500 transition-colors"
                />
              </div>

              {/* Max Price Filter */}
              <div className="flex items-center gap-2 min-w-[170px]">
                <span className="text-sm text-gray-500">Đến</span>
                <input
                  type="number"
                  min="0"
                  placeholder="1.000.000₫"
                  value={priceRange.max === 1000000 ? '' : priceRange.max}
                  onChange={(e) => handlePriceChange(priceRange.min, parseInt(e.target.value) || 1000000)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 text-sm rounded-lg focus:ring-2 focus:ring-red-500 transition-colors"
                />
              </div>

              {/* Sort Filter */}
              <div className="min-w-[150px]">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 text-sm rounded-lg focus:ring-2 focus:ring-red-500 transition-colors"
                >
                  <option value="newest">Mới Nhất</option>
                  <option value="price-low">Giá Thấp Nhất</option>
                  <option value="price-high">Giá Cao Nhất</option>
                  <option value="best-selling">Bán Chạy Nhất</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-gray-500">Đang tải sản phẩm...</div>
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <p className="text-gray-500 text-lg">Không tìm thấy sản phẩm phù hợp</p>
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center gap-2">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50"
                >
                  ← Trước
                </button>
                <span className="px-4 py-2 text-gray-700">Trang {page}</span>
                <button
                  onClick={() => setPage(page + 1)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  Tiếp →
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Store
