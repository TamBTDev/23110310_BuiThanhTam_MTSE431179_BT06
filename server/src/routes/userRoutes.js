const express = require('express');
const { createUser, handleLogin, handleForgotPassword, handleResetPassword, getUser } = require('../controllers/userController');
const auth = require('../middleware/auth');
const router = express.Router();

// Các routes xác thực (không cần token)
router.post("/register", createUser);
router.post("/login", handleLogin);
router.post("/forgot-password", handleForgotPassword);
router.post("/reset-password", handleResetPassword);

// Route yêu cầu xác thực
router.get("/user", auth, getUser);

module.exports = router;
