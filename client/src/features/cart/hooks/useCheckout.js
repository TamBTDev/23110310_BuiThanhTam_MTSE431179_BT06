import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { createOrder, fetchCart } from "../services/cartService";

export function useCheckout() {
  const { checking, authorized } = useAuthGuard();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ shippingAddress: "", phone: "", note: "" });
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

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.shippingAddress.trim() || !form.phone.trim()) {
      setError("Vui lòng nhập đầy đủ địa chỉ và số điện thoại");
      return;
    }

    try {
      setSubmitting(true);
      const res = await createOrder({
        shippingAddress: form.shippingAddress,
        phone: form.phone,
        note: form.note,
        paymentMethod: "COD"
      });

      if (res?.EC === 0) {
        navigate("/orders");
      } else {
        setError(res?.EM || "Đặt hàng thất bại");
      }
    } catch (err) {
      console.log(err);
      setError("Lỗi kết nối server");
    } finally {
      setSubmitting(false);
    }
  };

  return {
    cart,
    loading,
    submitting,
    error,
    form,
    setForm,
    handleSubmit,
    navigate
  };
}
