import type { Product } from "../models/Product.js";

export type SortOrder = "asc" | "desc";

export function sortByPrice(products: Product[], order: SortOrder = "asc"): Product[] {
  return [...products].sort((a, b) => {
    return order === "asc" ? a.price - b.price : b.price - a.price;
  });
}

export function sortByName(products: Product[], order: SortOrder = "asc"): Product[] {
  return [...products].sort((a, b) => {
    const comparison = a.name.localeCompare(b.name);
    return order === "asc" ? comparison : -comparison;
  });
}