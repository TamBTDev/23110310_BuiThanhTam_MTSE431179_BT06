import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getOrdersApi, cancelOrderApi } from '../util/api'

const statusLabel = {
  NEW: 'Đơn hàng mới',
  CONFIRMED: 'Đã xác nhận',
  PREPARING: 'Shop đang chuẩn bị',
  SHIPPING: 'Đang giao hàng',
  DELIVERED: 'Đã giao',
  CANCELED: 'Đã hủy',
  CANCEL_REQUESTED: 'Yêu cầu hủy'
}

function Orders() {
  const [orders, setOrders] = useState([])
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

    fetchOrders()
  }, [navigate])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const res = await getOrdersApi()
      if (res?.EC === 0) {
        setOrders(res.data || [])
      } else {
        setError(res?.EM || 'Không thể tải đơn hàng')
      }
    } catch (err) {
      console.log(err)
      setError('Lỗi kết nối server')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async (orderId) => {
    if (!confirm('Bạn có chắc muốn hủy đơn hàng?')) return
    try {
      const res = await cancelOrderApi(orderId)
      if (res?.EC === 0) {
        fetchOrders()
      } else {
        setError(res?.EM || 'Không thể hủy đơn')
      }
    } catch (err) {
      console.log(err)
      setError('Lỗi kết nối server')
    }
  }

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-slate-500">Đang tải đơn hàng...</div>
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <button onClick={() => navigate('/')} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700">
            ← Về trang chủ
          </button>
          <button onClick={() => navigate('/cart')} className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
            Giỏ hàng
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Theo dõi đơn hàng</h1>

        {error && <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

        {orders.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">
            Chưa có đơn hàng nào.
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Đơn #{order.id}</p>
                    <p className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleString('vi-VN')}</p>
                  </div>
                  <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                    {statusLabel[order.status] || order.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2 text-sm text-slate-600">
                  {order.items?.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                      <span>{item.product?.name} x{item.quantity}</span>
                      <span className="font-semibold text-slate-900">
                        {(Number(item.price || 0) * item.quantity).toLocaleString('vi-VN')}₫
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="text-sm font-semibold text-slate-900">
                    Tổng: {Number(order.totalAmount || 0).toLocaleString('vi-VN')}₫
                  </span>
                  <button
                    onClick={() => handleCancel(order.id)}
                    disabled={['DELIVERED', 'CANCELED', 'CANCEL_REQUESTED'].includes(order.status)}
                    className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                  >
                    Hủy đơn
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Orders
