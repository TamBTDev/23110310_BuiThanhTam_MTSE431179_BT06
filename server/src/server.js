const express = require("express");
const cors = require("cors");
require("dotenv").config();

const apiRoutes = require("./routes/api");
const { connection, sequelize } = require("./config/database");

// Import models để Sequelize sync bảng
const User = require("./models/user");
const Category = require("./models/category");
const Product = require("./models/product");
const ProductImage = require("./models/productImage");
const Cart = require("./models/cart");
const CartItem = require("./models/cartItem");
const Order = require("./models/order");
const OrderItem = require("./models/orderItem");

const app = express();

// ====================== CONFIG ======================
const port = process.env.PORT || 8080;

// ====================== MIDDLEWARE ======================
// CORS cho phép frontend (khác origin) gọi API
app.use(cors());

// Parse JSON và form payload cho REST API
app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);


// ====================== ROUTES ======================
app.use("/v1/api", apiRoutes);

// ====================== START SERVER ======================
const startServer = async () => {
  try {
    // Connect database
    await connection();

    // Sync model -> tạo/cập nhật bảng
    await sequelize.sync({ alter: true });

    console.log("Kết nối database thành công");

    // Run server
    app.listen(port, () => {
      console.log(`Backend chạy tại cổng ${port}`);
    });
  } catch (error) {
    console.log("Lỗi kết nối DB:", error);
  }
};

startServer();