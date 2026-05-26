const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./user');

// Cart: moi user co 1 gio hang
const Cart = sequelize.define('Cart', {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: User, key: 'id' }
  }
}, {
  tableName: 'carts',
  timestamps: true
});

// Quan he
User.hasOne(Cart, { foreignKey: 'userId', as: 'cart' });
Cart.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = Cart;
