import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/authService";

export function useRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    if (!name.trim()) {
      setError("Vui long nhap ten");
      return false;
    }
    if (!email.trim()) {
      setError("Vui long nhap email");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Email không hợp lệ");
      return false;
    }
    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự");
      return false;
    }
    if (password !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp");
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (!validateForm()) {
      setLoading(false);
      return;
    }

    try {
      const res = await register(name, email, password);

      if (res?.EC === 0) {
        setSuccess("Đăng ký thành công! Chuyển hướng đến đăng nhập...");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setError(res?.EM || "Đăng ký thất bại");
      }
    } catch (err) {
      setError("Lỗi kết nối server");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    name,
    setName,
    email,
    setEmail,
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
