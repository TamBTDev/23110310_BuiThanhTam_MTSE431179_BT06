import axios from './axios.customize';
const createUserApi = (name, email, password) => {
return axios.post("/v1/api/register", { name, email, password });
}
const loginApi = (email, password) => {
return axios.post("/v1/api/login", { email, password });
}
const forgotPasswordApi = (email) => {
return axios.post("/v1/api/forgot-password", { email });
}
const resetPasswordApi = (token, newPassword) => {
return axios.post("/v1/api/reset-password", { token, newPassword });
}
const getCartApi = () => {
return axios.get("/v1/api/cart");
}
const addToCartApi = (productId, quantity) => {
return axios.post("/v1/api/cart/items", { productId, quantity });
}
const updateCartItemApi = (itemId, quantity) => {
return axios.patch(`/v1/api/cart/items/${itemId}`, { quantity });
}
const removeCartItemApi = (itemId) => {
return axios.delete(`/v1/api/cart/items/${itemId}`);
}
const clearCartApi = () => {
return axios.delete("/v1/api/cart/clear");
}
const createOrderApi = (payload) => {
return axios.post("/v1/api/orders", payload);
}
const getOrdersApi = () => {
return axios.get("/v1/api/orders");
}
const getOrderDetailApi = (id) => {
return axios.get(`/v1/api/orders/${id}`);
}
const cancelOrderApi = (id) => {
return axios.patch(`/v1/api/orders/${id}/cancel`);
}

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
cancelOrderApi
};