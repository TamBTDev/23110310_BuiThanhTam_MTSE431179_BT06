import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCartApi, createOrderApi } from '../util/api'

function Checkout() {
  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ shippingAddress: '', phone: '', note: '' })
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.shippingAddress.trim() || !form.phone.trim()) {
      setError('Vui lòng nhập đầy đủ địa chỉ và số điện thoại')
      return
    }

    try {
      setSubmitting(true)
      const res = await createOrderApi({
        shippingAddress: form.shippingAddress,
        phone: form.phone,
        note: form.note,
        paymentMethod: 'COD'
      })

      if (res?.EC === 0) {
        navigate('/orders')
      } else {
        setError(res?.EM || 'Đặt hàng thất bại')
      }
    } catch (err) {
      console.log(err)
      setError('Lỗi kết nối server')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-slate-500">Đang tải thanh toán...</div>
  }

  const items = cart?.items || []
  const totalAmount = Number(cart?.totalAmount || 0)

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-slate-600">
        <p>Giỏ hàng trống. Không thể thanh toán.</p>
        <button
          onClick={() => navigate('/store')}
          className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white"
        >
          Quay lại cửa hàng
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <button onClick={() => navigate('/cart')} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700">
            ← Quay lại giỏ hàng
          </button>
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">Thanh toán COD</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
          <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-extrabold text-slate-900">Thông tin giao hàng</h1>

            {error && <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Địa chỉ</label>
                <input
                  type="text"
                  value={form.shippingAddress}
                  onChange={(e) => setForm((prev) => ({ ...prev, shippingAddress: e.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                  placeholder="Số nhà, đường, quận, thành phố"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Số điện thoại</label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                  placeholder="Số điện thoại liên hệ"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Ghi chú (tùy chọn)</label>
                <textarea
                  rows="3"
                  value={form.note}
                  onChange={(e) => setForm((prev) => ({ ...prev, note: e.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                  placeholder="Ví dụ: giao giờ hành chính"
                />
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-orange-700">
              Phương thức thanh toán: COD (thanh toán khi nhận hàng)
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-2xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-500 disabled:opacity-60"
            >
              {submitting ? 'Đang xử lý...' : 'Xác nhận đặt hàng'}
            </button>
          </form>

          <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Đơn hàng</h2>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-sm text-slate-600">
                  <div>
                    <p className="font-semibold text-slate-900">{item.product?.name}</p>
                    <p className="text-xs text-slate-500">x{item.quantity}</p>
                  </div>
                  <span className="font-semibold text-slate-900">
                    {(Number(item.product?.price || 0) * item.quantity).toLocaleString('vi-VN')}₫
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-base font-bold text-slate-900">
              <span>Tổng cộng</span>
              <span className="text-rose-600">{totalAmount.toLocaleString('vi-VN')}₫</span>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default Checkout
