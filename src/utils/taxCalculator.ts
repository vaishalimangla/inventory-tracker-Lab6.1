import { Product } from "../models/Product.js";


/// using tax rate of 8% for all products, as nothing mentioned in the instructions

export function calculateTax(product: Product, taxRate: number = 0.08): number {
  return product.price * (1 + taxRate);
}