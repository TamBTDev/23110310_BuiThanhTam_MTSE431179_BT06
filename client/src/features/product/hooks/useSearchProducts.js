import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { fetchCategories, fetchProducts, searchProducts } from "../services/productService";

const defaultPriceRange = { min: 0, max: 1000000 };

export function useSearchProducts(keyword) {
  const { user, checking, authorized } = useAuthGuard();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [priceRange, setPriceRange] = useState(defaultPriceRange);
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    if (checking || !authorized) return;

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
  }, [checking]);

  useEffect(() => {
    setPage(1);
  }, [keyword]);

  useEffect(() => {
    if (checking || !authorized) return;

    const loadProducts = async () => {
      try {
        setLoading(true);

        const params = {
          page,
          limit: 12,
          minPrice: priceRange.min,
          maxPrice: priceRange.max,
          sortBy
        };

        if (keyword) {
          params.keyword = keyword;
        }

        if (selectedCategory) {
          params.categoryId = selectedCategory;
        }

        const response = keyword ? await searchProducts(params) : await fetchProducts(params);
        if (response?.EC === 0) {
          setProducts(response?.data || []);
          setTotalPages(response?.totalPages || 1);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [checking, keyword, selectedCategory, priceRange, sortBy, page]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const nextKeyword = event.currentTarget.keyword?.value?.trim();
    navigate(nextKeyword ? `/search?q=${encodeURIComponent(nextKeyword)}` : "/search");
  };

  const resetFilters = () => {
    setSelectedCategory(null);
    setPriceRange(defaultPriceRange);
    setSortBy("newest");
    setPage(1);
  };

  return {
    user,
    categories,
    products,
    loading,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
    page,
    setPage,
    totalPages,
    handleLogout,
    handleSearch,
    resetFilters
  };
}
