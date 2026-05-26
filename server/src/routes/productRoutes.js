const express = require('express');
const { 
  getAllProducts,
  getProductsByCategory,
  searchProducts,
  getProductDetail,
  getPromotedProducts,
  getNewProducts,
  getBestsellerProducts,
  getMostViewedProducts,
  incrementViewCount
} = require('../controllers/productController');

const router = express.Router();

// Lấy danh sách sản phẩm
router.get("/", getAllProducts);
router.get("/search", searchProducts);
router.get("/promoted", getPromotedProducts);
router.get("/new", getNewProducts);
router.get("/bestsellers", getBestsellerProducts);
router.get("/mostviewed", getMostViewedProducts);

// Lấy sản phẩm theo danh mục
router.get("/category/:categoryId", getProductsByCategory);

// Tương tác chi tiết sản phẩm
router.post("/:slug/increment-view", incrementViewCount);
router.get("/:slug", getProductDetail);

module.exports = router;
