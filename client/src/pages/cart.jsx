import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCartApi, updateCartItemApi, removeCartItemApi, clearCartApi } from '../util/api'

function Cart() {
  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    const userData = localStorage.getItem('user')

    if (!token || !userData) {
      navigate('/login')
      return
    }

    fetchCart()
  }, [navigate])

  const fetchCart = async () => {
    try {
      setLoading(true)
      const res = await getCartApi()
      if (res?.EC === 0) {
        setCart(res.data)
      } else {
        setError(res?.EM || 'Không thể tải giỏ hàng')
      }
    } catch (err) {
      console.log(err)
      setError('Lỗi kết nối server')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateQuantity = async (itemId, quantity) => {
    try {
      const res = await updateCartItemApi(itemId, quantity)
      if (res?.EC === 0) {
        setCart(res.data)
      } else {
        setError(res?.EM || 'Cập nhật thất bại')
      }
    } catch (err) {
      console.log(err)
      setError('Lỗi kết nối server')
    }
  }

  const handleRemoveItem = async (itemId) => {
    try {
      const res = await removeCartItemApi(itemId)
      if (res?.EC === 0) {
        setCart(res.data)
      } else {
        setError(res?.EM || 'Xóa thất bại')
      }
    } catch (err) {
      console.log(err)
      setError('Lỗi kết nối server')
    }
  }

  const handleClearCart = async () => {
    if (!confirm('Bạn có chắc muốn xóa toàn bộ giỏ hàng?')) return
    try {
      const res = await clearCartApi()
      if (res?.EC === 0) {
        setCart(res.data)
      } else {
        setError(res?.EM || 'Xóa thất bại')
      }
    } catch (err) {
      console.log(err)
      setError('Lỗi kết nối server')
    }
  }

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-slate-500">Đang tải giỏ hàng...</div>
  }

  const items = cart?.items || []
  const totalAmount = Number(cart?.totalAmount || 0)

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <button onClick={() => navigate('/store')} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700">
            ← Tiếp tục mua hàng
          </button>
          <button onClick={() => navigate('/orders')} className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
            Đơn hàng
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-extrabold text-slate-900">Giỏ hàng</h1>
          {items.length > 0 && (
            <button
              onClick={handleClearCart}
              className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-500 hover:text-white"
            >
              Xóa tất cả
            </button>
          )}
        </div>

        {error && <div className="mb-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

        {items.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">
            Giỏ hàng trống. Hãy thêm sản phẩm nhé!
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.product?.image || item.product?.images?.[0]?.image || 'https://placehold.co/120x120'}
                        alt={item.product?.name}
                        className="h-20 w-20 rounded-2xl object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{item.product?.name}</p>
                        <p className="text-xs text-slate-500">{item.product?.category?.name || 'Sản phẩm'}</p>
                        <p className="mt-2 text-sm font-bold text-rose-600">
                          {Number(item.product?.price || 0).toLocaleString('vi-VN')}₫
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center overflow-hidden rounded-2xl border border-slate-200">
                        <button
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
                        >
                          −
                        </button>
                        <span className="px-4 text-sm font-semibold text-slate-700">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">Tóm tắt</h2>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
                <span>Tạm tính</span>
                <span className="font-semibold text-slate-900">{totalAmount.toLocaleString('vi-VN')}₫</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
                <span>Phí vận chuyển</span>
                <span className="font-semibold text-slate-900">0₫</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-base font-bold text-slate-900">
                <span>Tổng cộng</span>
                <span className="text-rose-600">{totalAmount.toLocaleString('vi-VN')}₫</span>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="mt-6 w-full rounded-2xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
              >
                Thanh toán COD
              </button>
            </aside>
          </div>
        )}
      </main>
    </div>
  )
}

export default Cart
