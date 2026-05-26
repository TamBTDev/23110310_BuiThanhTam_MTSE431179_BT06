import { clearCartApi, getCartApi, removeCartItemApi, updateCartItemApi, createOrderApi } from "../../../services/api";

export const fetchCart = () => getCartApi();

export const updateCartItem = (itemId, quantity) => updateCartItemApi(itemId, quantity);

export const removeCartItem = (itemId) => removeCartItemApi(itemId);

export const clearCart = () => clearCartApi();

export const createOrder = (payload) => createOrderApi(payload);
