import { useEffect, useState } from "react";
import { fetchCarouselProducts, fetchPagedProducts } from "../services/productService";

export function useProductCarousel(endpoint, limit) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const response = await fetchCarouselProducts(endpoint, limit);
        if (response?.EC === 0) {
          setProducts(response?.data || []);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [endpoint, limit]);

  return { products, loading };
}

export function usePagedProductCarousel(endpoint, pageSize, topLimit) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [endpoint]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const response = await fetchPagedProducts(endpoint, {
          page,
          limit: pageSize,
          topLimit
        });

        if (response?.EC === 0) {
          setProducts(response?.data || []);
          setTotalPages(response?.totalPages || 1);
        }
      } catch (error) {
        console.error("Error fetching paged products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [endpoint, page, pageSize, topLimit]);

  return { products, loading, page, setPage, totalPages };
}
