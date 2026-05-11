const express = require('express');
const { createUser, handleLogin, handleForgotPassword, handleResetPassword, getUser } =
require('../controllers/userController');
const auth = require('../middleware/auth');
const routerAPI = express.Router();

// Public routes (không cần token)
routerAPI.post("/register", createUser);
routerAPI.post("/login", handleLogin);
routerAPI.post("/forgot-password", handleForgotPassword);
routerAPI.post("/reset-password", handleResetPassword);

// Protected routes (cần token)
routerAPI.get("/user", auth, getUser);

module.exports = routerAPI;