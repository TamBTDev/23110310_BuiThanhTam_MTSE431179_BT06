const User = require('../models/user');
const Cart = require('../models/cart');
const CartItem = require('../models/cartItem');
const Product = require('../models/product');

// Tim user theo email lay tu JWT
const getUserByEmail = async (email) => {
  return User.findOne({ where: { email } });
};

// Moi user co 1 cart; tao neu chua ton tai
const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ where: { userId } });
  if (!cart) {
    cart = await Cart.create({ userId });
  }
  return cart;
};

// Tinh tong tien = gia * so luong
const buildCartResponse = (cart, items) => {
  const totalAmount = items.reduce((sum, item) => {
    const price = Number(item.product?.price || 0);
    return sum + price * item.quantity;
  }, 0);

  return {
    EC: 0,
    data: {
      id: cart.id,
      userId: cart.userId,
      items,
      totalAmount
    }
  };
};

const getCartService = async (email) => {
  try {
    const user = await getUserByEmail(email);
    if (!user) return { EC: 1, EM: 'User không tồn tại' };

    const cart = await getOrCreateCart(user.id);
    const items = await CartItem.findAll({
      where: { cartId: cart.id },
      include: [{ model: Product, as: 'product' }],
      order: [['createdAt', 'DESC']]
    });

    return buildCartResponse(cart, items);
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: 'Lỗi server' };
  }
};

// Them vao gio hoac tang so luong
const addToCartService = async (email, productId, quantity = 1) => {
  try {
    const user = await getUserByEmail(email);
    if (!user) return { EC: 1, EM: 'User không tồn tại' };

    const product = await Product.findByPk(productId);
    if (!product) return { EC: 1, EM: 'Sản phẩm không tồn tại' };

    const cart = await getOrCreateCart(user.id);

    const existing = await CartItem.findOne({
      where: { cartId: cart.id, productId }
    });

    if (existing) {
      existing.quantity += Number(quantity) || 1;
      await existing.save();
    } else {
      await CartItem.create({
        cartId: cart.id,
        productId,
        quantity: Number(quantity) || 1
      });
    }

    return getCartService(email);
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: 'Lỗi server' };
  }
};

// Cap nhat so luong; xoa neu < 1
const updateCartItemService = async (email, itemId, quantity) => {
  try {
    const user = await getUserByEmail(email);
    if (!user) return { EC: 1, EM: 'User không tồn tại' };

    const cart = await getOrCreateCart(user.id);
    const item = await CartItem.findOne({ where: { id: itemId, cartId: cart.id } });
    if (!item) return { EC: 1, EM: 'Mục giỏ hàng không tồn tại' };

    const nextQuantity = Number(quantity);
    if (!nextQuantity || nextQuantity < 1) {
      await item.destroy();
      return getCartService(email);
    }

    item.quantity = nextQuantity;
    await item.save();

    return getCartService(email);
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: 'Lỗi server' };
  }
};

const removeCartItemService = async (email, itemId) => {
  try {
    const user = await getUserByEmail(email);
    if (!user) return { EC: 1, EM: 'User không tồn tại' };

    const cart = await getOrCreateCart(user.id);
    const item = await CartItem.findOne({ where: { id: itemId, cartId: cart.id } });
    if (!item) return { EC: 1, EM: 'Mục giỏ hàng không tồn tại' };

    await item.destroy();
    return getCartService(email);
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: 'Lỗi server' };
  }
};

const clearCartService = async (email) => {
  try {
    const user = await getUserByEmail(email);
    if (!user) return { EC: 1, EM: 'User không tồn tại' };

    const cart = await getOrCreateCart(user.id);
    await CartItem.destroy({ where: { cartId: cart.id } });

    return getCartService(email);
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: 'Lỗi server' };
  }
};

module.exports = {
  getCartService,
  addToCartService,
  updateCartItemService,
  removeCartItemService,
  clearCartService
};
