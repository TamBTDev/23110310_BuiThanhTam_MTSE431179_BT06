import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addToCartApi } from "../../../services/api";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { fetchProductDetail, incrementProductView } from "../services/productService";

export function useProductDetail(slug) {
  const { checking, authorized } = useAuthGuard();
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [mainSwiper, setMainSwiper] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (checking || !authorized) return;

    const loadProduct = async () => {
      try {
        setLoading(true);
        const response = await fetchProductDetail(slug);

        if (response?.EC === 0) {
          setProduct(response?.data);
          setSimilarProducts(response?.similarProducts || []);
        } else {
          navigate("/store");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        navigate("/store");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [checking, slug, navigate]);

  useEffect(() => {
    setQuantity(1);
    setActiveImageIndex(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product?.slug) {
      return;
    }

    const viewKey = `view-counted:${product.slug}`;
    if (sessionStorage.getItem(viewKey)) {
      return;
    }

    sessionStorage.setItem(viewKey, "1");
    incrementProductView(product.slug).catch((error) => {
      console.error("Error incrementing product view count:", error);
    });
  }, [product?.slug]);

  const handleQuantityChange = (newQuantity) => {
    if (!product) return;
    const nextQuantity = Math.min(Math.max(newQuantity, 1), product.stock || 1);
    setQuantity(nextQuantity);
  };

  const handleAddToCart = async () => {
    try {
      const res = await addToCartApi(product.id, quantity);
      if (res?.EC === 0) {
        alert("Đã thêm vào giỏ hàng");
      } else {
        alert(res?.EM || "Thêm vào giỏ hàng thất bại");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Lỗi kết nối server");
    }
  };

  const handleBuyNow = async () => {
    try {
      const res = await addToCartApi(product.id, quantity);
      if (res?.EC === 0) {
        navigate("/checkout");
      } else {
        alert(res?.EM || "Không thể thanh toán");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Lỗi kết nối server");
    }
  };

  return {
    product,
    similarProducts,
    quantity,
    loading,
    mainSwiper,
    setMainSwiper,
    activeImageIndex,
    setActiveImageIndex,
    handleQuantityChange,
    handleAddToCart,
    handleBuyNow
  };
}
