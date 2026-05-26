import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Login, Register, ForgotPassword, ResetPassword } from "./features/auth";
import { Home, Store, Detail, Search } from "./features/product";
import { Cart, Checkout } from "./features/cart";
import { Orders } from "./features/order";
import { Profile, Users } from "./features/user";

import "./App.css";

// React Router dinh nghia route cho SPA
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Auth */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Forgot Password */}
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* Reset Password */}
        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />

        {/* Profile */}
        <Route
          path="/profile"
          element={<Profile />}
        />

        {/* Users (Admin only) */}
        <Route
          path="/users"
          element={<Users />}
        />

        {/* E-commerce */}
        <Route
          path="/store"
          element={<Store />}
        />

        <Route
          path="/product/:slug"
          element={<Detail />}
        />

        <Route
          path="/search"
          element={<Search />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="/orders"
          element={<Orders />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;