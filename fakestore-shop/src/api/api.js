export const BASE_URL = "https://fakestoreapi.com";

export const productsUrl = (category) =>
  category && category !== "all"
    ? `${BASE_URL}/products/category/${encodeURIComponent(category)}`
    : `${BASE_URL}/products`;

export const productUrl = (id) => `${BASE_URL}/products/${id}`;
export const categoriesUrl = `${BASE_URL}/products/categories`;
