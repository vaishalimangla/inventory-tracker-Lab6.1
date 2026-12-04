import type { Product } from "../models/Product.js";

export type SortOrder = "asc" | "desc";

export function sortByPrice(products: Product[], order: SortOrder = "asc"): Product[] {
  // 1. Make a copy so we don't change the original list
  const sortedProducts = [...products];

  // 2. Sort the copy using a standard function instead of =>
  sortedProducts.sort(function (a: Product, b: Product): number {
    if (order === "asc") {
      return a.price - b.price; // Cheapest first
    } else {
      return b.price - a.price; // Most expensive first
    }
  });

  // 3. Return the newly sorted list
  return sortedProducts;
}

export function sortByName(products: Product[], order: SortOrder = "asc"): Product[] {
  // 1. Make a copy so we don't change the original list
  const sortedProducts = [...products];

  // 2. Sort the copy alphabetically using a standard function
  sortedProducts.sort(function (a: Product, b: Product): number {
    const comparison = a.name.localeCompare(b.name);

    if (order === "asc") {
      return comparison; // A to Z
    } else {
      return -comparison; // Z to A
    }
  });

  // 3. Return the newly sorted list
  return sortedProducts;
}