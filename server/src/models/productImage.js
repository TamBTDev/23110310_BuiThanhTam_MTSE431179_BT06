const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Product = require('./product');

const ProductImage = sequelize.define('ProductImage', {
    productId: { 
        type: DataTypes.INTEGER, 
        references: { model: Product, key: 'id' },
        allowNull: false
    },
    image: { type: DataTypes.STRING, allowNull: false },
    order: { type: DataTypes.INTEGER, defaultValue: 0 }
}, {
    tableName: 'product_images',
    timestamps: true
});

Product.hasMany(ProductImage, { foreignKey: 'productId', as: 'images', onDelete: 'CASCADE' });
ProductImage.belongsTo(Product, { foreignKey: 'productId' });

module.exports = ProductImage;
