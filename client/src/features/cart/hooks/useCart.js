import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { clearCart, fetchCart, removeCartItem, updateCartItem } from "../services/cartService";

export function useCart() {
  const { checking, authorized } = useAuthGuard();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (checking || !authorized) return;

    const loadCart = async () => {
      try {
        setLoading(true);
        const res = await fetchCart();
        if (res?.EC === 0) {
          setCart(res.data);
        } else {
          setError(res?.EM || "Không thể tải giỏ hàng");
        }
      } catch (err) {
        console.log(err);
        setError("Lỗi kết nối server");
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, [checking]);

  const handleUpdateQuantity = async (itemId, quantity) => {
    try {
      const res = await updateCartItem(itemId, quantity);
      if (res?.EC === 0) {
        setCart(res.data);
      } else {
        setError(res?.EM || "Cập nhật thất bại");
      }
    } catch (err) {
      console.log(err);
      setError("Lỗi kết nối server");
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      const res = await removeCartItem(itemId);
      if (res?.EC === 0) {
        setCart(res.data);
      } else {
        setError(res?.EM || "Xóa thất bại");
      }
    } catch (err) {
      console.log(err);
      setError("Lỗi kết nối server");
    }
  };

  const handleClearCart = async () => {
    if (!confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng?")) return;
    try {
      const res = await clearCart();
      if (res?.EC === 0) {
        setCart(res.data);
      } else {
        setError(res?.EM || "Xóa thất bại");
      }
    } catch (err) {
      console.log(err);
      setError("Lỗi kết nối server");
    }
  };

  return {
    cart,
    loading,
    error,
    handleUpdateQuantity,
    handleRemoveItem,
    handleClearCart,
    navigate
  };
}
