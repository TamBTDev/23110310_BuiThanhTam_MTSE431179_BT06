import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocalUser } from "../../../hooks/useLocalUser";
import { fetchCategories } from "../services/productService";

export function useHomeData() {
  const { user } = useLocalUser();
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await fetchCategories();
        if (response?.EC === 0) {
          setCategories(response?.data || []);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    loadCategories();
  }, []);

  const handleLogout = () => {
    if (confirm("Bạn có chắc chắn muốn đăng xuất?")) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  return { user, categories, handleLogout };
}
