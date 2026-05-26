const express = require('express');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart
} = require('../controllers/cartController');
const auth = require('../middleware/auth');

const router = express.Router();

// Tất cả các route giỏ hàng đều cần xác thực bằng JWT
router.use(auth);

router.get("/", getCart);
router.post("/items", addToCart);
router.patch("/items/:itemId", updateCartItem);
router.delete("/items/:itemId", removeCartItem);
router.delete("/clear", clearCart);

module.exports = router;
