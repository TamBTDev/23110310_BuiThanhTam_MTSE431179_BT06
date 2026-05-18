const Product = require("../models/product");
const Category = require("../models/category");
const ProductImage = require("../models/productImage");
const { Op } = require("sequelize");

const buildSortClause = (sortBy = "newest") => {
  switch (sortBy) {
    case "price-low":
      return [["price", "ASC"]];
    case "price-high":
      return [["price", "DESC"]];
    case "best-selling":
      return [["sold", "DESC"], ["createdAt", "DESC"]];
    case "rating":
      return [["rating", "DESC"], ["sold", "DESC"]];
    default:
      return [["createdAt", "DESC"]];
  }
};

const buildProductWhereClause = (filters = {}, keyword = "") => {
  const whereClause = {};

  if (filters.categoryId) {
    whereClause.categoryId = parseInt(filters.categoryId);
  }

  if (filters.minPrice || filters.maxPrice) {
    whereClause.price = {};
    if (filters.minPrice) whereClause.price[Op.gte] = parseFloat(filters.minPrice);
    if (filters.maxPrice) whereClause.price[Op.lte] = parseFloat(filters.maxPrice);
  }

  if (filters.rating) {
    whereClause.rating = { [Op.gte]: parseFloat(filters.rating) };
  }

  if (filters.promoted === "true" || filters.promoted === true) {
    whereClause.isPromoted = true;
  }

  if (filters.isNew === "true" || filters.isNew === true) {
    whereClause.isNew = true;
  }

  if (keyword) {
    whereClause[Op.or] = [
      { name: { [Op.like]: `%${keyword}%` } },
      { description: { [Op.like]: `%${keyword}%` } }
    ];
  }

  return whereClause;
};

const getRankedProductsService = async ({ orderField, page = 1, limit = 5, topLimit = 10 }) => {
  try {
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 5;
    topLimit = parseInt(topLimit) || 10;

    const rankedProducts = await Product.findAll({
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: ProductImage, as: "images", attributes: ["id", "image", "order"] }
      ],
      order: [[orderField, "DESC"], ["createdAt", "DESC"]],
      limit: topLimit,
      distinct: true
    });

    const totalItems = rankedProducts.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / limit));
    const currentPage = Math.min(page, totalPages);
    const start = (currentPage - 1) * limit;
    const data = rankedProducts.slice(start, start + limit);

    return {
      EC: 0,
      data,
      totalItems,
      totalPages,
      currentPage
    };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: "Lỗi server" };
  }
};

// ====================== GET ALL PRODUCTS ======================
const getAllProductsService = async (page = 1, limit = 12, filters = {}, sortBy = "newest") => {
  try {
    // Convert to integers
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 12;
    const offset = (page - 1) * limit;
    const whereClause = buildProductWhereClause(filters);

    const { count, rows } = await Product.findAndCountAll({
      where: whereClause,
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: ProductImage, as: "images", attributes: ["id", "image", "order"] }
      ],
      offset: parseInt(offset),
      limit: parseInt(limit),
      order: buildSortClause(sortBy),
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
const searchProductsService = async (keyword, page = 1, limit = 12, filters = {}, sortBy = "newest") => {
  try {
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 12;
    const offset = (page - 1) * limit;
    const whereClause = buildProductWhereClause(filters, keyword);

    const { count, rows } = await Product.findAndCountAll({
      where: whereClause,
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: ProductImage, as: "images", attributes: ["id", "image", "order"] }
      ],
      offset: parseInt(offset),
      limit: parseInt(limit),
      order: buildSortClause(sortBy),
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
const getBestsellerProductsService = async (page = 1, limit = 5, topLimit = 10) => {
  return getRankedProductsService({ orderField: "sold", page, limit, topLimit });
};

// ====================== GET MOST VIEWED PRODUCTS ======================
const getMostViewedProductsService = async (page = 1, limit = 5, topLimit = 10) => {
  return getRankedProductsService({ orderField: "viewCount", page, limit, topLimit });
};

// ====================== INCREMENT PRODUCT VIEW COUNT ======================
const incrementProductViewCountService = async (slug) => {
  try {
    const product = await Product.findOne({ where: { slug } });

    if (!product) {
      return { EC: 1, EM: "Sản phẩm không tồn tại" };
    }

    await product.increment("viewCount", { by: 1 });

    return { EC: 0, EM: "Tăng lượt xem thành công" };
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
  getMostViewedProductsService,
  incrementProductViewCountService,
  getAllCategoriesService
};
