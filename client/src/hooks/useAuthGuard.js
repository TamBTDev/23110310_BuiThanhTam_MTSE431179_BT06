import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const defaultDeniedMessage = "❌ Bạn không có quyền truy cập trang này!\nChỉ admin mới có thể xem danh sách users.";

export function useAuthGuard({ requireAdmin = false, redirectTo = "/login", deniedMessage = defaultDeniedMessage } = {}) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const userData = localStorage.getItem("user");

    if (!token || !userData) {
      navigate(redirectTo);
      setAuthorized(false);
      setChecking(false);
      return;
    }

    const parsed = JSON.parse(userData);
    if (requireAdmin && parsed.role !== "ADMIN") {
      alert(deniedMessage);
      navigate("/");
      setAuthorized(false);
      setChecking(false);
      return;
    }

    setUser(parsed);
    setAuthorized(true);
    setChecking(false);
  }, [navigate, requireAdmin, redirectTo, deniedMessage]);

  return { user, checking, authorized };
}
