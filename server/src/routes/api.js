const express = require('express');

const userRoutes = require('./userRoutes');
const productRoutes = require('./productRoutes');
const categoryRoutes = require('./categoryRoutes');
const cartRoutes = require('./cartRoutes');
const orderRoutes = require('./orderRoutes');

const routerAPI = express.Router();

// Sử dụng các router con
// Các routes được gộp tại đây và mount vào /v1/api trong server.js
routerAPI.use('/', userRoutes); // Các route /register, /login, /user
routerAPI.use('/products', productRoutes); // Các route /products/...
routerAPI.use('/categories', categoryRoutes); // Các route /categories/...
routerAPI.use('/cart', cartRoutes); // Các route /cart/...
routerAPI.use('/orders', orderRoutes); // Các route /orders/...

module.exports = routerAPI;