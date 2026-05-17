const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Category = sequelize.define('Category', {
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    description: { type: DataTypes.TEXT },
    image: { type: DataTypes.STRING },
    slug: { type: DataTypes.STRING, unique: true }
}, {
    tableName: 'categories',
    timestamps: true
});

module.exports = Category;
