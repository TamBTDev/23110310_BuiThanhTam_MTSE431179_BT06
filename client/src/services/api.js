import http from "../libs/http";
// Wrapper nhe cho cac endpoint Express
const createUserApi = (name, email, password) => {
  return http.post("/v1/api/register", { name, email, password });
};
const loginApi = (email, password) => {
  return http.post("/v1/api/login", { email, password });
};
const forgotPasswordApi = (email) => {
  return http.post("/v1/api/forgot-password", { email });
};
const resetPasswordApi = (token, newPassword) => {
  return http.post("/v1/api/reset-password", { token, newPassword });
};
const getCartApi = () => {
  return http.get("/v1/api/cart");
};
const addToCartApi = (productId, quantity) => {
  return http.post("/v1/api/cart/items", { productId, quantity });
};
const updateCartItemApi = (itemId, quantity) => {
  return http.patch(`/v1/api/cart/items/${itemId}`, { quantity });
};
const removeCartItemApi = (itemId) => {
  return http.delete(`/v1/api/cart/items/${itemId}`);
};
const clearCartApi = () => {
  return http.delete("/v1/api/cart/clear");
};
const createOrderApi = (payload) => {
  return http.post("/v1/api/orders", payload);
};
const getOrdersApi = () => {
  return http.get("/v1/api/orders");
};
const getOrderDetailApi = (id) => {
  return http.get(`/v1/api/orders/${id}`);
};
const cancelOrderApi = (id) => {
  return http.patch(`/v1/api/orders/${id}/cancel`);
};
const changePasswordApi = (oldPassword, newPassword) => {
  return http.post("/v1/api/change-password", { oldPassword, newPassword });
};

export {
  createUserApi,
  loginApi,
  forgotPasswordApi,
  resetPasswordApi,
  getCartApi,
  addToCartApi,
  updateCartItemApi,
  removeCartItemApi,
  clearCartApi,
  createOrderApi,
  getOrdersApi,
  getOrderDetailApi,
  cancelOrderApi,
  changePasswordApi
};
