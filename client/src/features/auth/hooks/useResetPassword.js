import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { resetPassword } from "../services/authService";

export function useResetPassword(token) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!token) {
      setError("Không tìm thấy token, link đã hết hạn!");
      return;
    }

    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    if (password !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp");
      return;
    }

    setLoading(true);

    try {
      const res = await resetPassword(token, password);

      if (res?.EC === 0) {
        setSuccess("Cập nhật mật khẩu thành công! Chuyển hướng đến đăng nhập...");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setError(res?.EM || "Cập nhật thất bại");
      }
    } catch (err) {
      setError("Lỗi kết nối server");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    error,
    success,
    loading,
    handleSubmit
  };
}
