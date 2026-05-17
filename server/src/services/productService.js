const Product = require("../models/product");
const Category = require("../models/category");
const ProductImage = require("../models/productImage");
const { Op } = require("sequelize");

// ====================== GET ALL PRODUCTS ======================
const getAllProductsService = async (page = 1, limit = 12, filters = {}) => {
  try {
    // Convert to integers
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 12;
    const offset = (page - 1) * limit;
    let whereClause = {};

    // Filter by category
    if (filters.categoryId) {
      whereClause.categoryId = parseInt(filters.categoryId);
    }

    // Filter by price range
    if (filters.minPrice || filters.maxPrice) {
      whereClause.price = {};
      if (filters.minPrice) whereClause.price[Op.gte] = parseFloat(filters.minPrice);
      if (filters.maxPrice) whereClause.price[Op.lte] = parseFloat(filters.maxPrice);
    }

    // Filter by rating
    if (filters.rating) {
      whereClause.rating = { [Op.gte]: parseFloat(filters.rating) };
    }

    // Filter by promoted
    if (filters.promoted === "true" || filters.promoted === true) {
      whereClause.isPromoted = true;
    }

    // Filter by new
    if (filters.isNew === "true" || filters.isNew === true) {
      whereClause.isNew = true;
    }

    const { count, rows } = await Product.findAndCountAll({
      where: whereClause,
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: ProductImage, as: "images", attributes: ["id", "image", "order"] }
      ],
      offset: parseInt(offset),
      limit: parseInt(limit),
      order: [["createdAt", "DESC"]],
      distinct: true
    });

    return {
      EC: 0,
      data: rows,
      totalItems: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: "Lỗi server" };
  }
};

// ====================== GET PRODUCTS BY CATEGORY ======================
const getProductsByCategoryService = async (categoryId, page = 1, limit = 12) => {
  try {
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 12;
    categoryId = parseInt(categoryId);
    const offset = (page - 1) * limit;

    const { count, rows } = await Product.findAndCountAll({
      where: { categoryId },
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: ProductImage, as: "images", attributes: ["id", "image", "order"] }
      ],
      offset: parseInt(offset),
      limit: parseInt(limit),
      order: [["createdAt", "DESC"]],
      distinct: true
    });

    return {
      EC: 0,
      data: rows,
      totalItems: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: "Lỗi server" };
  }
};

// ====================== SEARCH PRODUCTS ======================
const searchProductsService = async (keyword, page = 1, limit = 12) => {
  try {
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 12;
    const offset = (page - 1) * limit;

    const { count, rows } = await Product.findAndCountAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${keyword}%` } },
          { description: { [Op.like]: `%${keyword}%` } }
        ]
      },
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: ProductImage, as: "images", attributes: ["id", "image", "order"] }
      ],
      offset: parseInt(offset),
      limit: parseInt(limit),
      order: [["createdAt", "DESC"]],
      distinct: true
    });

    return {
      EC: 0,
      data: rows,
      totalItems: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: "Lỗi server" };
  }
};

// ====================== GET PRODUCT BY ID/SLUG ======================
const getProductDetailService = async (slug) => {
  try {
    const product = await Product.findOne({
      where: { slug },
      include: [
        { model: Category, as: "category", attributes: ["id", "name", "slug"] },
        { model: ProductImage, as: "images", attributes: ["id", "image", "order"], order: [["order", "ASC"]] }
      ]
    });

    if (!product) {
      return { EC: 1, EM: "Sản phẩm không tồn tại" };
    }

    // Get similar products (same category)
    const similarProducts = await Product.findAll({
      where: {
        categoryId: product.categoryId,
        id: { [Op.not]: product.id }
      },
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: ProductImage, as: "images", attributes: ["id", "image"], limit: 1 }
      ],
      limit: 6
    });

    return {
      EC: 0,
      data: product,
      similarProducts
    };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: "Lỗi server" };
  }
};

// ====================== GET PROMOTED PRODUCTS ======================
const getPromotedProductsService = async (limit = 8) => {
  try {
    limit = parseInt(limit) || 8;
    const products = await Product.findAll({
      where: { isPromoted: true },
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: ProductImage, as: "images", attributes: ["id", "image"], limit: 1 }
      ],
      limit: parseInt(limit),
      order: [["createdAt", "DESC"]]
    });

    return { EC: 0, data: products };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: "Lỗi server" };
  }
};

// ====================== GET NEW PRODUCTS ======================
const getNewProductsService = async (limit = 8) => {
  try {
    limit = parseInt(limit) || 8;
    const products = await Product.findAll({
      where: { isNew: true },
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: ProductImage, as: "images", attributes: ["id", "image"], limit: 1 }
      ],
      limit: parseInt(limit),
      order: [["createdAt", "DESC"]]
    });

    return { EC: 0, data: products };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: "Lỗi server" };
  }
};

// ====================== GET BESTSELLER PRODUCTS ======================
const getBestsellerProductsService = async (limit = 8) => {
  try {
    limit = parseInt(limit) || 8;
    const products = await Product.findAll({
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: ProductImage, as: "images", attributes: ["id", "image"], limit: 1 }
      ],
      limit: parseInt(limit),
      order: [["sold", "DESC"]]
    });

    return { EC: 0, data: products };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: "Lỗi server" };
  }
};

// ====================== GET ALL CATEGORIES ======================
const getAllCategoriesService = async () => {
  try {
    const categories = await Category.findAll({
      order: [["name", "ASC"]],
      attributes: ["id", "name", "slug", "image"]
    });

    return { EC: 0, data: categories };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: "Lỗi server" };
  }
};

module.exports = {
  getAllProductsService,
  getProductsByCategoryService,
  searchProductsService,
  getProductDetailService,
  getPromotedProductsService,
  getNewProductsService,
  getBestsellerProductsService,
  getAllCategoriesService
};
