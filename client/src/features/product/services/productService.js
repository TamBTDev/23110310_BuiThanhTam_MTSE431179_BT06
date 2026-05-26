import http from "../../../libs/http";

export const fetchCategories = () => http.get("/v1/api/categories");

export const fetchProducts = (params) => http.get("/v1/api/products", { params });

export const searchProducts = (params) => http.get("/v1/api/products/search", { params });

export const fetchProductDetail = (slug) => http.get(`/v1/api/products/${slug}`);

export const incrementProductView = (slug) => http.post(`/v1/api/products/${slug}/increment-view`);

export const fetchCarouselProducts = (endpoint, limit) => http.get(`${endpoint}?limit=${limit}`);

export const fetchPagedProducts = (endpoint, params) => http.get(endpoint, { params });
