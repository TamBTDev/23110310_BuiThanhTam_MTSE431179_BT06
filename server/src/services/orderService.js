const { Op } = require('sequelize');
const User = require('../models/user');
const Cart = require('../models/cart');
const CartItem = require('../models/cartItem');
const Order = require('../models/order');
const OrderItem = require('../models/orderItem');
const Product = require('../models/product');
const { sequelize } = require('../config/database');

// Rule: tu dong xac nhan va thoi gian huy la 30 phut
const THIRTY_MIN_MS = 30 * 60 * 1000;

const getUserByEmail = async (email) => {
  return User.findOne({ where: { email } });
};

// Tu dong xac nhan don NEW qua thoi han
const autoConfirmOrders = async (userId) => {
  const cutoff = new Date(Date.now() - THIRTY_MIN_MS);
  await Order.update(
    { status: 'CONFIRMED' },
    {
      where: {
        userId,
        status: 'NEW',
        createdAt: { [Op.lte]: cutoff }
      }
    }
  );
};

// Tinh tong tien tu gia snapshot cua item
const buildOrderTotal = (items) => {
  return items.reduce((sum, item) => sum + item.quantity * Number(item.price || 0), 0);
};

const getOrdersService = async (email) => {
  try {
    const user = await getUserByEmail(email);
    if (!user) return { EC: 1, EM: 'User không tồn tại' };

    await autoConfirmOrders(user.id);

    const orders = await Order.findAll({
      where: { userId: user.id },
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    return { EC: 0, data: orders };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: 'Lỗi server' };
  }
};

const getOrderDetailService = async (email, orderId) => {
  try {
    const user = await getUserByEmail(email);
    if (!user) return { EC: 1, EM: 'User không tồn tại' };

    await autoConfirmOrders(user.id);

    const order = await Order.findOne({
      where: { id: orderId, userId: user.id },
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }]
        }
      ]
    });

    if (!order) return { EC: 1, EM: 'Đơn hàng không tồn tại' };

    return { EC: 0, data: order };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: 'Lỗi server' };
  }
};

// Checkout COD: tao don va xoa cart trong 1 transaction
const createOrderService = async (email, payload) => {
  const { shippingAddress, phone, note, paymentMethod } = payload || {};

  if (!shippingAddress || !phone) {
    return { EC: 1, EM: 'Thiếu địa chỉ hoặc số điện thoại' };
  }

  if (paymentMethod && paymentMethod !== 'COD') {
    return { EC: 1, EM: 'Hiện chỉ hỗ trợ COD' };
  }

  try {
    const user = await getUserByEmail(email);
    if (!user) return { EC: 1, EM: 'User không tồn tại' };

    const cart = await Cart.findOne({ where: { userId: user.id } });
    if (!cart) return { EC: 1, EM: 'Giỏ hàng trống' };

    const cartItems = await CartItem.findAll({
      where: { cartId: cart.id },
      include: [{ model: Product, as: 'product' }]
    });

    if (!cartItems.length) return { EC: 1, EM: 'Giỏ hàng trống' };

    const orderItemsData = cartItems.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
      price: item.product?.price || 0
    }));

    const totalAmount = buildOrderTotal(orderItemsData);

    const result = await sequelize.transaction(async (t) => {
      const order = await Order.create(
        {
          userId: user.id,
          status: 'NEW',
          paymentMethod: 'COD',
          totalAmount,
          shippingAddress,
          phone,
          note
        },
        { transaction: t }
      );

      const itemsToCreate = orderItemsData.map((item) => ({
        ...item,
        orderId: order.id
      }));

      await OrderItem.bulkCreate(itemsToCreate, { transaction: t });
      await CartItem.destroy({ where: { cartId: cart.id }, transaction: t });

      return order;
    });

    const orderDetail = await Order.findOne({
      where: { id: result.id },
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }]
        }
      ]
    });

    return { EC: 0, data: orderDetail, EM: 'Đặt hàng thành công (COD)' };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: 'Lỗi server' };
  }
};

// Rule huy: trong 30 phut hoac gui yeu cau khi dang chuan bi/giao hang
const cancelOrderService = async (email, orderId) => {
  try {
    const user = await getUserByEmail(email);
    if (!user) return { EC: 1, EM: 'User không tồn tại' };

    const order = await Order.findOne({ where: { id: orderId, userId: user.id } });
    if (!order) return { EC: 1, EM: 'Đơn hàng không tồn tại' };

    const createdAt = new Date(order.createdAt);
    const canCancelNow = Date.now() - createdAt.getTime() <= THIRTY_MIN_MS;

    if (order.status === 'PREPARING' || order.status === 'SHIPPING') {
      order.status = 'CANCEL_REQUESTED';
      await order.save();
      return { EC: 0, EM: 'Đã gửi yêu cầu hủy đơn cho shop', data: order };
    }

    if ((order.status === 'NEW' || order.status === 'CONFIRMED') && canCancelNow) {
      order.status = 'CANCELED';
      await order.save();
      return { EC: 0, EM: 'Đã hủy đơn hàng', data: order };
    }

    return { EC: 1, EM: 'Không thể hủy đơn ở trạng thái hiện tại' };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: 'Lỗi server' };
  }
};

module.exports = {
  getOrdersService,
  getOrderDetailService,
  createOrderService,
  cancelOrderService
};
