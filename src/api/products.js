import { apiRequest } from "./client";

// Get products with pagination
export function getProducts({
  limit = 12,
  skip = 0,
  signal,
} = {}) {
  return apiRequest(
    `/products?limit=${limit}&skip=${skip}`,
    { signal }
  );
}

// Get all products
export function getAllProducts({ signal } = {}) {
  return apiRequest("/products?limit=0", { signal });
  // limit=0 means "give me all"
}

// Search products by name or keyword
export function searchProducts(query, { signal } = {}) {
  return apiRequest(
    `/products/search?q=${encodeURIComponent(query)}`,
    { signal }
  );
}

// Get a single product using its ID
export function getProduct(id, { signal } = {}) {
  return apiRequest(`/products/${id}`, { signal });
}

// Get all product categories
export function getCategories({ signal } = {}) {
  return apiRequest("/products/categories", { signal });
}

// Get top-rated products
export function getTopRated({ limit = 8, signal } = {}) {
  return apiRequest(
    `/products?sortBy=rating&order=desc&limit=${limit}`,
    { signal }
  );
}