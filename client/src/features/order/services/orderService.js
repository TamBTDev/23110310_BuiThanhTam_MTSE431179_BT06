import { cancelOrderApi, getOrdersApi } from "../../../services/api";

export const fetchOrders = () => getOrdersApi();

export const cancelOrder = (orderId) => cancelOrderApi(orderId);
