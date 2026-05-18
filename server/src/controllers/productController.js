const {
  getAllProductsService,
  getProductsByCategoryService,
  searchProductsService,
  getProductDetailService,
  getPromotedProductsService,
  getNewProductsService,
  getBestsellerProductsService,
  getMostViewedProductsService,
  incrementProductViewCountService,
  getAllCategoriesService
} = require("../services/productService");

// Get all products with filters
const getAllProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const filters = {
      categoryId: req.query.categoryId ? parseInt(req.query.categoryId) : null,
      minPrice: req.query.minPrice ? parseFloat(req.query.minPrice) : null,
      maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice) : null,
      rating: req.query.rating ? parseFloat(req.query.rating) : null,
      promoted: req.query.promoted === "true" ? true : null,
      isNew: req.query.isNew === "true" ? true : null
    };
    const sortBy = req.query.sortBy || "newest";

    const data = await getAllProductsService(page, limit, filters, sortBy);
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ EC: -1, EM: "Lỗi server" });
  }
};

// Get products by category
const getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;

    const data = await getProductsByCategoryService(categoryId, page, limit);
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ EC: -1, EM: "Lỗi server" });
  }
};

// Search products
const searchProducts = async (req, res) => {
  try {
    const { keyword } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const filters = {
      categoryId: req.query.categoryId ? parseInt(req.query.categoryId) : null,
      minPrice: req.query.minPrice ? parseFloat(req.query.minPrice) : null,
      maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice) : null,
      rating: req.query.rating ? parseFloat(req.query.rating) : null,
      promoted: req.query.promoted === "true" ? true : null,
      isNew: req.query.isNew === "true" ? true : null
    };
    const sortBy = req.query.sortBy || "newest";

    if (!keyword) {
      return res.status(400).json({ EC: 1, EM: "Vui lòng nhập từ khóa tìm kiếm" });
    }

    const data = await searchProductsService(keyword, page, limit, filters, sortBy);
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ EC: -1, EM: "Lỗi server" });
  }
};

// Get product detail
const getProductDetail = async (req, res) => {
  try {
    const { slug } = req.params;

    const data = await getProductDetailService(slug);
    if (data.EC === 0) {
      return res.status(200).json(data);
    } else {
      return res.status(404).json(data);
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ EC: -1, EM: "Lỗi server" });
  }
};

// Get promoted products
const getPromotedProducts = async (req, res) => {
  try {
    const limit = req.query.limit || 8;
    const data = await getPromotedProductsService(limit);
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ EC: -1, EM: "Lỗi server" });
  }
};

// Get new products
const getNewProducts = async (req, res) => {
  try {
    const limit = req.query.limit || 8;
    const data = await getNewProductsService(limit);
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ EC: -1, EM: "Lỗi server" });
  }
};

// Get bestseller products
const getBestsellerProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const topLimit = parseInt(req.query.topLimit) || 10;
    const data = await getBestsellerProductsService(page, limit, topLimit);
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ EC: -1, EM: "Lỗi server" });
  }
};

// Get most viewed products
const getMostViewedProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const topLimit = parseInt(req.query.topLimit) || 10;
    const data = await getMostViewedProductsService(page, limit, topLimit);
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ EC: -1, EM: "Lỗi server" });
  }
};

// Increment view count
const incrementViewCount = async (req, res) => {
  try {
    const { slug } = req.params;
    const data = await incrementProductViewCountService(slug);

    if (data.EC === 0) {
      return res.status(200).json(data);
    }

    return res.status(404).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ EC: -1, EM: "Lỗi server" });
  }
};

// Get all categories
const getAllCategories = async (req, res) => {
  try {
    const data = await getAllCategoriesService();
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ EC: -1, EM: "Lỗi server" });
  }
};

module.exports = {
  getAllProducts,
  getProductsByCategory,
  searchProducts,
  getProductDetail,
  getPromotedProducts,
  getNewProducts,
  getBestsellerProducts,
  getMostViewedProducts,
  incrementViewCount,
  getAllCategories
};
