import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { fetchCategories, fetchProducts } from "../services/productService";

const defaultPriceRange = { min: 0, max: 1000000 };

export function useStoreProducts(categoryParam) {
  const { user, checking, authorized } = useAuthGuard();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [priceRange, setPriceRange] = useState(defaultPriceRange);
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const sentinelRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(Number(categoryParam));
    }
  }, [categoryParam]);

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

        if (selectedCategory) {
          params.categoryId = selectedCategory;
        }

        const response = await fetchProducts(params);
        if (response?.EC === 0) {
          const incoming = response?.data || [];
          setProducts((prev) => (page === 1 ? incoming : [...prev, ...incoming]));
          setTotalPages(response?.totalPages || 1);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [checking, selectedCategory, priceRange, sortBy, page]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !loading && page < totalPages) {
            setPage((current) => current + 1);
          }
        });
      },
      { root: null, rootMargin: "400px", threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [loading, page, totalPages]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const keyword = event.currentTarget.search?.value?.trim();
    if (keyword) {
      navigate(`/search?q=${encodeURIComponent(keyword)}`);
    }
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
    sentinelRef,
    handleLogout,
    handleSearch,
    resetFilters
  };
}
