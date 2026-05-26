const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./user');

// Order: thong tin don hang + trang thai + COD
const Order = sequelize.define('Order', {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: User, key: 'id' }
  },
  status: {
    type: DataTypes.ENUM(
      'NEW',
      'CONFIRMED',
      'PREPARING',
      'SHIPPING',
      'DELIVERED',
      'CANCELED',
      'CANCEL_REQUESTED'
    ),
    allowNull: false,
    defaultValue: 'NEW'
  },
  paymentMethod: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'COD'
  },
  totalAmount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  shippingAddress: {
    type: DataTypes.STRING,
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false
  },
  note: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'orders',
  timestamps: true
});

// Quan he
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = Order;
