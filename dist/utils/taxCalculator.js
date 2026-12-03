import { Product } from "../models/Product.js";
/// using tax rate of 8% for all products, as nothing mentioned in the instructions
export function calculateTax(product, taxRate = 0.08) {
    return product.price * (1 + taxRate);
}
//# sourceMappingURL=taxCalculator.js.map