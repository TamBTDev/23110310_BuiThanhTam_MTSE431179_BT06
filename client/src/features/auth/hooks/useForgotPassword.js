import { useState } from "react";
import { forgotPassword } from "../services/authService";

export function useForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const res = await forgotPassword(email);

      if (res?.EC === 0) {
        setSuccess("Kiểm tra Terminal Backend để lấy link reset password!");
        setEmail("");
      } else {
        setError(res?.EM || "Yêu cầu thất bại");
      }
    } catch (err) {
      setError("Lỗi kết nối server");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    error,
    success,
    loading,
    handleSubmit
  };
}
