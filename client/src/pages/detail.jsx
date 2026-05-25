import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import ProductCard from '../components/ProductCard'
import axios from '../util/axios.customize'
import { addToCartApi } from '../util/api'
import '../styles/detail.css'

function Detail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [similarProducts, setSimilarProducts] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [mainSwiper, setMainSwiper] = useState(null)
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (!token) {
      navigate('/login')
      return
    }

    fetchProductDetail()
  }, [slug, navigate])

  useEffect(() => {
    setQuantity(1)
    setActiveImageIndex(0)
  }, [product?.id])

  useEffect(() => {
    if (!product?.slug) {
      return
    }

    const viewKey = `view-counted:${product.slug}`
    if (sessionStorage.getItem(viewKey)) {
      return
    }

    sessionStorage.setItem(viewKey, '1')
    axios.post(`/v1/api/products/${product.slug}/increment-view`).catch((error) => {
      console.error('Error incrementing product view count:', error)
    })
  }, [product?.slug])

  const fetchProductDetail = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`/v1/api/products/${slug}`)

      if (response?.EC === 0) {
        setProduct(response?.data)
        setSimilarProducts(response?.similarProducts || [])
      } else {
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
    if (!product) return
    const nextQuantity = Math.min(Math.max(newQuantity, 1), product.stock || 1)
    setQuantity(nextQuantity)
  }

  const handleAddToCart = async () => {
    try {
      const res = await addToCartApi(product.id, quantity)
      if (res?.EC === 0) {
        alert('Đã thêm vào giỏ hàng')
      } else {
        alert(res?.EM || 'Thêm vào giỏ hàng thất bại')
      }
    } catch (error) {
      console.error('Error adding to cart:', error)
      alert('Lỗi kết nối server')
    }
  }

  const handleBuyNow = async () => {
    try {
      const res = await addToCartApi(product.id, quantity)
      if (res?.EC === 0) {
        navigate('/checkout')
      } else {
        alert(res?.EM || 'Không thể thanh toán')
      }
    } catch (error) {
      console.error('Error adding to cart:', error)
      alert('Lỗi kết nối server')
    }
  }

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-slate-500">Đang tải sản phẩm...</div>
  }

  if (!product) {
    return <div className="flex min-h-screen items-center justify-center text-slate-500">Sản phẩm không tồn tại</div>
  }

  const discount = product.discount || 0
  const originalPrice = product.originalPrice || product.price
  const displayPrice = product.price
  const images = (product.images && product.images.length > 0)
    ? product.images.map((item) => item.image).filter(Boolean)
    : [product.image || 'https://placehold.co/900x900/f8fafc/94a3b8?text=No+Image']
  const hasMultipleImages = images.length > 1
  const stock = Number(product.stock || 0)
  const sold = Number(product.sold || 0)
  const rating = Number(product.rating || 0)

  return (
    <div className="app-shell">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <button onClick={() => navigate('/store')} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700">
            ← Quay lại cửa hàng
          </button>
          <button onClick={() => navigate('/')} className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
            Shophub
          </button>
          <div className="hidden items-center gap-2 sm:flex">
            <button
              onClick={() => navigate('/cart')}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700"
            >
              Giỏ hàng
            </button>
            <button
              onClick={() => navigate('/orders')}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700"
            >
              Đơn hàng
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:py-10">
        <nav className="mb-6 text-sm text-slate-500">
          <button onClick={() => navigate('/')} className="hover:text-orange-600">Trang chủ</button>
          <span className="px-2">/</span>
          <button onClick={() => navigate('/store')} className="hover:text-orange-600">Cửa hàng</button>
          {product.category && (
            <>
              <span className="px-2">/</span>
              <button onClick={() => navigate(`/store?category=${product.category.id}`)} className="hover:text-orange-600">
                {product.category.name}
              </button>
            </>
          )}
          <span className="px-2">/</span>
          <span className="text-slate-900">{product.name}</span>
        </nav>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-4xl border border-slate-200 bg-white/90 p-4 shadow-[0_18px_50px_rgba(15,23,42,0.08)] sm:p-5">
            {hasMultipleImages ? (
              <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                onSwiper={setMainSwiper}
                onSlideChange={(swiper) => setActiveImageIndex(swiper.realIndex)}
                className="detail-swiper overflow-hidden rounded-[28px]"
              >
                {images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <div className="flex aspect-square items-center justify-center bg-linear-to-br from-slate-50 via-white to-orange-50/60 p-6">
                      <img
                        src={image}
                        alt={`${product.name} - ${index + 1}`}
                        className="h-full w-full object-contain"
                        onError={(e) => {
                          e.target.onerror = null
                          e.target.src = 'https://placehold.co/900x900/f8fafc/94a3b8?text=No+Image'
                        }}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-[28px] bg-linear-to-br from-slate-50 via-white to-orange-50/60 p-6">
                <img
                  src={images[0]}
                  alt={product.name}
                  className="h-full w-full object-contain"
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src = 'https://placehold.co/900x900/f8fafc/94a3b8?text=No+Image'
                  }}
                />
              </div>
            )}

            {hasMultipleImages && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => mainSwiper?.slideTo(index)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition ${activeImageIndex === index ? 'border-orange-500 ring-4 ring-orange-100' : 'border-slate-200 hover:border-orange-300'}`}
                  >
                    <img src={image} alt={`${product.name} thumbnail ${index + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-4xl border border-slate-200 bg-white/90 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)] sm:p-8">
            {product.category && (
              <button
                onClick={() => navigate(`/store?category=${product.category.id}`)}
                className="section-label"
              >
                {product.category.name}
              </button>
            )}

            <h1 className="page-title mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{product.name}</h1>

            <div className="mt-5 rounded-3xl border border-orange-200 bg-orange-50/80 p-5">
              <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-orange-700">Mô tả ngắn</h2>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                {product.description || 'Không có mô tả chi tiết'}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, index) => (
                  <span key={index} className={index < Math.round(rating) ? 'text-amber-400' : 'text-slate-200'}>★</span>
                ))}
              </div>
              <span>{rating.toFixed(1)} sao</span>
              <span>{sold} đã bán</span>
            </div>

            <div className="mt-6 rounded-3xl bg-slate-50 p-5">
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-4xl font-black text-rose-600">{Number(displayPrice).toLocaleString('vi-VN')}₫</span>
                {discount > 0 && (
                  <>
                    <span className="text-xl text-slate-400 line-through">{Number(originalPrice).toLocaleString('vi-VN')}₫</span>
                    <span className="rounded-full bg-rose-500 px-3 py-1 text-sm font-bold text-white">-{discount}%</span>
                  </>
                )}
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-4">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Tồn kho</p>
                <p className={`mt-2 text-lg font-bold ${stock > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {stock > 0 ? `${stock} sản phẩm` : 'Hết hàng'}
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Đã bán</p>
                <p className="mt-2 text-lg font-bold text-slate-900">{sold} sản phẩm</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Lượt xem</p>
                <p className="mt-2 text-lg font-bold text-slate-900">{Number(product.viewCount || 0)} lượt</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Đánh giá</p>
                <p className="mt-2 text-lg font-bold text-slate-900">{rating.toFixed(1)} / 5</p>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-slate-500">Chi tiết mô tả</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {product.description || 'Không có mô tả chi tiết'}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <span className="text-sm font-semibold text-slate-700">Số lượng</span>
              <div className="flex items-center overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  className="px-4 py-3 text-lg font-semibold text-slate-600 transition hover:bg-slate-100"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => handleQuantityChange(Number(e.target.value) || 1)}
                  min="1"
                  max={stock || 1}
                  className="w-20 border-x border-slate-200 py-3 text-center text-sm outline-none"
                />
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="px-4 py-3 text-lg font-semibold text-slate-600 transition hover:bg-slate-100"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-slate-500">Tối đa {stock || 0} sản phẩm</span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                onClick={handleAddToCart}
                disabled={stock === 0}
                className="rounded-2xl border border-slate-200 bg-slate-100 px-5 py-4 text-sm font-semibold text-slate-800 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Thêm vào giỏ hàng
              </button>
              <button
                onClick={handleBuyNow}
                disabled={stock === 0}
                className="rounded-2xl bg-orange-600 px-5 py-4 text-sm font-semibold text-white transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Mua ngay
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {product.isPromoted && (
                <span className="rounded-full bg-rose-50 px-3 py-1 text-sm font-semibold text-rose-700">Khuyến mãi</span>
              )}
              {product.isNew && (
                <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-semibold text-sky-700">Mới</span>
              )}
            </div>
          </div>
        </section>

        {similarProducts.length > 0 && (
          <section className="mt-10">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <span className="section-label">Gợi ý</span>
                <h2 className="section-title mt-3 text-2xl font-bold text-slate-900">Sản phẩm tương tự</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {similarProducts.slice(0, 4).map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default Detail
