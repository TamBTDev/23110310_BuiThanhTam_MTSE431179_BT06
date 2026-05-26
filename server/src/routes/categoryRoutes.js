const express = require('express');
const { getAllCategories } = require('../controllers/productController');

const router = express.Router();

router.get("/", getAllCategories);

module.exports = router;
