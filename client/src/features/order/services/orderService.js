import { cancelOrderApi, getOrdersApi, getOrderDetailApi } from "../../../services/api";

export const fetchOrders = () => getOrdersApi();

export const cancelOrder = (orderId) => cancelOrderApi(orderId);

export const fetchOrderDetail = (orderId) => getOrderDetailApi(orderId);
