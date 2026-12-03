mport type { Product } from "../models/Product.js";
import { PhysicalProduct } from "../models/PhysicalProduct.js";

export function applyBulkDiscountsToInventory(
  products: Product[],
  minQuantity: number = 10,
  minWeight: number = 5,
  discountPercentage: number = 15
): void {
  for (const product of products) {
    if (product instanceof PhysicalProduct) {
      product.applyBulkDiscount(minQuantity, minWeight, discountPercentage);
    }
  }
}