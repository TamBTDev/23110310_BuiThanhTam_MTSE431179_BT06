import { useNavigate } from "react-router-dom";
import { useOrders } from "../hooks/useOrders";

const statusLabel = {
  NEW: "Đơn hàng mới",
  CONFIRMED: "Đã xác nhận",
  PREPARING: "Shop đang chuẩn bị",
  SHIPPING: "Đang giao hàng",
  DELIVERED: "Đã giao",
  CANCELED: "Đã hủy",
  CANCEL_REQUESTED: "Yêu cầu hủy"
};

function Orders() {
  const navigate = useNavigate();
  const { orders, loading, error, selectedOrder, loadingDetail, handleCancel, handleViewDetail, closeDetailModal } = useOrders();

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-slate-500">Đang tải đơn hàng...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <button onClick={() => navigate("/")} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700">
            ← Về trang chủ
          </button>
          <button onClick={() => navigate("/cart")} className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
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
                    <p className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleString("vi-VN")}</p>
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
                        {(Number(item.price || 0) * item.quantity).toLocaleString("vi-VN")}₫
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="text-sm font-semibold text-slate-900">
                    Tổng: {Number(order.totalAmount || 0).toLocaleString("vi-VN")}₫
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewDetail(order.id)}
                      disabled={loadingDetail}
                      className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                    >
                      Xem chi tiết
                    </button>
                    <button
                      onClick={() => handleCancel(order.id)}
                      disabled={["DELIVERED", "CANCELED", "CANCEL_REQUESTED"].includes(order.status)}
                      className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                    >
                      Hủy đơn
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl relative">
            <button 
              onClick={closeDetailModal}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              ✕
            </button>
            
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Chi tiết đơn hàng #{selectedOrder.id}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="rounded-xl bg-slate-50 p-4">
                <h3 className="font-semibold text-slate-800 mb-3">Thông tin giao hàng</h3>
                <p className="text-sm text-slate-600 mb-1"><span className="font-medium text-slate-700">Người nhận:</span> {selectedOrder.user?.name || "Bạn"}</p>
                <p className="text-sm text-slate-600 mb-1"><span className="font-medium text-slate-700">Số điện thoại:</span> {selectedOrder.phone}</p>
                <p className="text-sm text-slate-600 mb-1"><span className="font-medium text-slate-700">Địa chỉ:</span> {selectedOrder.shippingAddress}</p>
                {selectedOrder.note && (
                  <p className="text-sm text-slate-600 mt-2"><span className="font-medium text-slate-700">Ghi chú:</span> {selectedOrder.note}</p>
                )}
              </div>
              
              <div className="rounded-xl bg-slate-50 p-4">
                <h3 className="font-semibold text-slate-800 mb-3">Trạng thái đơn hàng</h3>
                <p className="text-sm text-slate-600 mb-1">
                  <span className="font-medium text-slate-700">Trạng thái:</span> 
                  <span className="ml-2 rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-800">
                    {statusLabel[selectedOrder.status] || selectedOrder.status}
                  </span>
                </p>
                <p className="text-sm text-slate-600 mb-1"><span className="font-medium text-slate-700">Ngày đặt:</span> {new Date(selectedOrder.createdAt).toLocaleString("vi-VN")}</p>
                <p className="text-sm text-slate-600"><span className="font-medium text-slate-700">Thanh toán:</span> {selectedOrder.paymentMethod === 'COD' ? 'Thanh toán khi nhận hàng' : selectedOrder.paymentMethod}</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-slate-800 mb-3">Danh sách sản phẩm</h3>
              <div className="space-y-3">
                {selectedOrder.items?.map((item) => (
                  <div key={item.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                    <div className="flex items-center gap-3">
                      {item.product?.images?.[0] ? (
                         <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-md border border-slate-200">
                           <img src={item.product.images[0].image} alt={item.product.name} className="h-full w-full object-cover" />
                         </div>
                      ) : (
                         <div className="h-12 w-12 flex-shrink-0 rounded-md bg-slate-100"></div>
                      )}
                      <div>
                        <p className="text-sm font-medium text-slate-800 line-clamp-1">{item.product?.name}</p>
                        <p className="text-xs text-slate-500">{Number(item.price || 0).toLocaleString("vi-VN")}₫ x {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-slate-900 ml-4">
                      {(Number(item.price || 0) * item.quantity).toLocaleString("vi-VN")}₫
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center rounded-xl bg-slate-900 p-4 text-white">
              <span className="font-medium">Tổng thanh toán</span>
              <span className="text-xl font-bold">{Number(selectedOrder.totalAmount || 0).toLocaleString("vi-VN")}₫</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
