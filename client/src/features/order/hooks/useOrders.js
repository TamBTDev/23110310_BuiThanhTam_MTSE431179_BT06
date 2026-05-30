import { useEffect, useState } from "react";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { cancelOrder, fetchOrders, fetchOrderDetail } from "../services/orderService";

export function useOrders() {
  const { checking, authorized } = useAuthGuard();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await fetchOrders();
      if (res?.EC === 0) {
        setOrders(res.data || []);
      } else {
        setError(res?.EM || "Không thể tải đơn hàng");
      }
    } catch (err) {
      console.log(err);
      setError("Lỗi kết nối server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (checking || !authorized) return;
    loadOrders();
  }, [checking]);

  const handleCancel = async (orderId) => {
    if (!confirm("Bạn có chắc muốn hủy đơn hàng?")) return;
    try {
      const res = await cancelOrder(orderId);
      if (res?.EC === 0) {
        loadOrders();
      } else {
        setError(res?.EM || "Không thể hủy đơn");
      }
    } catch (err) {
      console.log(err);
      setError("Lỗi kết nối server");
    }
  };

  const handleViewDetail = async (orderId) => {
    try {
      setLoadingDetail(true);
      setError("");
      const res = await fetchOrderDetail(orderId);
      if (res?.EC === 0) {
        setSelectedOrder(res.data);
      } else {
        setError(res?.EM || "Không thể tải chi tiết đơn hàng");
      }
    } catch (err) {
      console.log(err);
      setError("Lỗi kết nối server");
    } finally {
      setLoadingDetail(false);
    }
  };

  const closeDetailModal = () => {
    setSelectedOrder(null);
  };

  return { orders, loading, error, selectedOrder, loadingDetail, handleCancel, handleViewDetail, closeDetailModal };
}
