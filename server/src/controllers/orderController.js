const {
  getOrdersService,
  getOrderDetailService,
  createOrderService,
  cancelOrderService
} = require('../services/orderService');

const getOrders = async (req, res) => {
  const data = await getOrdersService(req.user.email);
  return res.status(data.EC === 0 ? 200 : 400).json(data);
};

const getOrderDetail = async (req, res) => {
  const { id } = req.params;
  const data = await getOrderDetailService(req.user.email, id);
  return res.status(data.EC === 0 ? 200 : 400).json(data);
};

const createOrder = async (req, res) => {
  const data = await createOrderService(req.user.email, req.body);
  return res.status(data.EC === 0 ? 200 : 400).json(data);
};

const cancelOrder = async (req, res) => {
  const { id } = req.params;
  const data = await cancelOrderService(req.user.email, id);
  return res.status(data.EC === 0 ? 200 : 400).json(data);
};

module.exports = {
  getOrders,
  getOrderDetail,
  createOrder,
  cancelOrder
};
