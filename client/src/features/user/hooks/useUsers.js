import { useEffect, useState } from "react";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { fetchUsers } from "../services/userService";

export function useUsers() {
  const { checking, authorized } = useAuthGuard({ requireAdmin: true });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (checking || !authorized) return;

    const loadUsers = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await fetchUsers();

        if (response?.EC === 0) {
          setUsers(response?.data || []);
        } else {
          setError(response?.EM || "Lỗi tải danh sách users");
        }
      } catch (err) {
        console.log(err);
        setError("Lỗi kết nối server");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, [checking]);

  return { users, loading, error };
}
