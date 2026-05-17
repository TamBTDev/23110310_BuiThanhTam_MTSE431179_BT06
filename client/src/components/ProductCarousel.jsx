import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import axios from '../util/axios.customize'

function ProductCarousel({ title, endpoint, limit = 8 }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [scrollPosition, setScrollPosition] = useState(0)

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
    const container = document.getElementById(`carousel-${title}`)
    if (container) {
      const scrollAmount = 300
      if (direction === 'left') {
        container.scrollLeft -= scrollAmount
      } else {
        container.scrollLeft += scrollAmount
      }
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Đang tải...</div>
      </div>
    )
  }

  if (products.length === 0) {
    return null
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          <a href={`/store?filter=${title.toLowerCase()}`} className="text-red-500 hover:text-red-700 font-semibold">
            Xem tất cả →
          </a>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Products Grid */}
          <div
            id={`carousel-${title}`}
            className="overflow-x-auto scrollbar-hide py-4 px-1"
            style={{ scrollBehavior: 'smooth' }}
          >
            <div className="flex gap-6 pb-4">
              {products.map((product) => (
                <div key={product.id} className="flex-shrink-0 w-[280px]">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 z-10"
          >
            ←
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 z-10"
          >
            →
          </button>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  )
}

export default ProductCarousel
