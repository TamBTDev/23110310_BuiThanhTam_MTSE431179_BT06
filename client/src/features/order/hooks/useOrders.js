import { useEffect, useState } from "react";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { cancelOrder, fetchOrders } from "../services/orderService";

export function useOrders() {
  const { checking, authorized } = useAuthGuard();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return { orders, loading, error, handleCancel };
}
