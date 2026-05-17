import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import ProductCard from '../components/ProductCard'
import axios from '../util/axios.customize'
import '../styles/detail.css'

function Detail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [similarProducts, setSimilarProducts] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('access_token')
    if (!token) {
      navigate('/login')
      return
    }

    fetchProductDetail()
  }, [slug, navigate])

  const fetchProductDetail = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`/v1/api/products/${slug}`)
      
      if (response?.EC === 0) {
        setProduct(response?.data)
        setSimilarProducts(response?.similarProducts || [])
      } else {
        console.error('Product not found')
        navigate('/store')
      }
    } catch (error) {
      console.error('Error fetching product:', error)
      navigate('/store')
    } finally {
      setLoading(false)
    }
  }

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity)
    }
  }

  const handleAddToCart = () => {
    alert(`Thêm ${quantity} sản phẩm vào giỏ hàng`)
    // TODO: Implement add to cart functionality
  }

  const handleBuyNow = () => {
    alert(`Mua ngay ${quantity} sản phẩm`)
    // TODO: Implement buy now functionality
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-gray-500 text-lg">Đang tải sản phẩm...</div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-gray-500 text-lg">Sản phẩm không tồn tại</div>
      </div>
    )
  }

  const discount = product.discount || 0
  const originalPrice = product.originalPrice || product.price
  const displayPrice = product.price
  const images = product.images || []
  const hasMultipleImages = images.length > 1

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/store')}
            className="text-gray-600 hover:text-gray-800 mb-4"
          >
            ← Quay lại cửa hàng
          </button>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4 text-sm text-gray-600">
        <a href="/" className="hover:text-red-500">Trang chủ</a> / 
        <a href="/store" className="hover:text-red-500"> Cửa hàng</a> / 
        {product.category && (
          <a href={`/store?category=${product.category.id}`} className="hover:text-red-500">
            {' '}{product.category.name}
          </a>
        )} / 
        <span className="text-gray-800"> {product.name}</span>
      </div>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-lg shadow-md p-8">
          
          {/* Image Gallery */}
          <div className="flex flex-col">
            {hasMultipleImages ? (
              <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                className="w-full h-96 rounded-lg overflow-hidden bg-gray-100 mb-4"
              >
                {images.map((img, index) => (
                  <SwiperSlide key={index}>
                    <div className="w-full h-full flex items-center justify-center">
                      <img
                        src={img.image || 'https://via.placeholder.com/500x500'}
                        alt={`${product.name} - ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <div className="w-full h-96 rounded-lg overflow-hidden bg-gray-100 mb-4 flex items-center justify-center">
                <img
                  src={product.image || 'https://via.placeholder.com/500x500'}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Thumbnail Gallery */}
            {hasMultipleImages && (
              <div className="flex gap-2">
                {images.slice(0, 5).map((img, index) => (
                  <div
                    key={index}
                    className="w-20 h-20 rounded-lg overflow-hidden cursor-pointer border-2 border-gray-200 hover:border-red-500"
                  >
                    <img
                      src={img.image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            {/* Category */}
            {product.category && (
              <p className="text-gray-600 text-sm mb-2 font-semibold">
                📁 {product.category.name}
              </p>
            )}

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`text-2xl ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                    ★
                  </span>
                ))}
              </div>
              <span className="text-gray-600">({Math.floor(product.sold)} bán)</span>
            </div>

            {/* Price Section */}
            <div className="border-b pb-4 mb-4">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-4xl font-bold text-red-600">
                  {displayPrice.toLocaleString('vi-VN')}₫
                </span>
                {discount > 0 && (
                  <>
                    <span className="text-xl text-gray-500 line-through">
                      {originalPrice.toLocaleString('vi-VN')}₫
                    </span>
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full font-bold">
                      -{discount}%
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Stock Info */}
            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
              <p className={`text-lg font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock > 0 ? (
                  <>📦 Còn {product.stock} sản phẩm</>
                ) : (
                  <>❌ Hết hàng</>
                )}
              </p>
              <p className="text-gray-600 text-sm mt-1">
                Đã bán: {product.sold} sản phẩm
              </p>
            </div>

            {/* Description */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Mô Tả Sản Phẩm</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {product.description || 'Không có mô tả chi tiết'}
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6 flex items-center gap-4">
              <span className="font-semibold text-gray-800">Số Lượng:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  className="px-4 py-2 text-lg text-gray-600 hover:bg-gray-100"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                  className="w-16 text-center border-l border-r border-gray-300 py-2"
                  min="1"
                  max={product.stock}
                />
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="px-4 py-2 text-lg text-gray-600 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-gray-600">
                (Tối đa: {product.stock})
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                🛒 Thêm Vào Giỏ Hàng
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                💳 Mua Ngay
              </button>
            </div>

            {/* Badges */}
            <div className="flex gap-2">
              {product.isPromoted && (
                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                  🔥 Khuyến Mãi
                </span>
              )}
              {product.isNew && (
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                  ⭐ Mới
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Sản Phẩm Tương Tự
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {similarProducts.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4">ShopHub</h3>
              <p className="text-gray-400 text-sm">
                Nơi cung cấp sản phẩm chất lượng cao với giá cạnh tranh
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Về Chúng Tôi</h4>
              <ul className="text-gray-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Thông Tin</a></li>
                <li><a href="#" className="hover:text-white">Liên Hệ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Hỗ Trợ</h4>
              <ul className="text-gray-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-white">FAQ</a></li>
                <li><a href="#" className="hover:text-white">Chính Sách</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Theo Dõi</h4>
              <ul className="text-gray-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Facebook</a></li>
                <li><a href="#" className="hover:text-white">Instagram</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 ShopHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Detail
