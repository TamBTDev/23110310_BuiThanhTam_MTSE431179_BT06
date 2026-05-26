const express = require('express');
const {
  getOrders,
  getOrderDetail,
  createOrder,
  cancelOrder
} = require('../controllers/orderController');
const auth = require('../middleware/auth');

const router = express.Router();

// Tất cả các route đơn hàng đều cần xác thực
router.use(auth);

router.get("/", getOrders);
router.get("/:id", getOrderDetail);
router.post("/", createOrder);
router.patch("/:id/cancel", cancelOrder);

module.exports = router;
