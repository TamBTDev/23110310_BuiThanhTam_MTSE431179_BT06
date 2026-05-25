const {
  getCartService,
  addToCartService,
  updateCartItemService,
  removeCartItemService,
  clearCartService
} = require('../services/cartService');

const getCart = async (req, res) => {
  const data = await getCartService(req.user.email);
  return res.status(data.EC === 0 ? 200 : 400).json(data);
};

const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;
  const data = await addToCartService(req.user.email, productId, quantity);
  return res.status(data.EC === 0 ? 200 : 400).json(data);
};

const updateCartItem = async (req, res) => {
  const { itemId } = req.params;
  const { quantity } = req.body;
  const data = await updateCartItemService(req.user.email, itemId, quantity);
  return res.status(data.EC === 0 ? 200 : 400).json(data);
};

const removeCartItem = async (req, res) => {
  const { itemId } = req.params;
  const data = await removeCartItemService(req.user.email, itemId);
  return res.status(data.EC === 0 ? 200 : 400).json(data);
};

const clearCart = async (req, res) => {
  const data = await clearCartService(req.user.email);
  return res.status(data.EC === 0 ? 200 : 400).json(data);
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart
};
