const express = require('express');
const { createUser, handleLogin, handleForgotPassword, handleResetPassword, getUser } =
require('../controllers/userController');
const { 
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
} = require('../controllers/productController');
const auth = require('../middleware/auth');
const routerAPI = express.Router();

// Public routes (không cần token)
routerAPI.post("/register", createUser);
routerAPI.post("/login", handleLogin);
routerAPI.post("/forgot-password", handleForgotPassword);
routerAPI.post("/reset-password", handleResetPassword);

// Protected routes (cần token)
routerAPI.get("/user", auth, getUser);

// Product routes (public)
routerAPI.get("/products", getAllProducts);
routerAPI.get("/products/search", searchProducts);
routerAPI.get("/products/promoted", getPromotedProducts);
routerAPI.get("/products/new", getNewProducts);
routerAPI.get("/products/bestsellers", getBestsellerProducts);
routerAPI.get("/products/mostviewed", getMostViewedProducts);
routerAPI.post("/products/:slug/increment-view", incrementViewCount);
routerAPI.get("/products/category/:categoryId", getProductsByCategory);
routerAPI.get("/products/:slug", getProductDetail);

// Category routes (public)
routerAPI.get("/categories", getAllCategories);

module.exports = routerAPI;