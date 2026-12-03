import { Product } from "./models/Product.js";
import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";
// Create instances of PhysicalProduct and DigitalProduct
const laptop = new PhysicalProduct("P101", "Wireless Mechanical Keyboard", 120.0, 0.85);
const ebook = new DigitalProduct("D202", "TypeScript Design Patterns E-Book", 35.0, 15);
laptop.applyDiscount(10); // Apply a 10% discount to the physical product
// Store them in a typed Product array
const products = [laptop, ebook];
// Loop through each product to display details and final price with tax
for (const product of products) {
    console.log(product.displayDetails());
    const finalPrice = calculateTax(product);
    console.log(`Final Price (with tax): $${finalPrice.toFixed(2)}`);
    console.log("-----------------------------------");
}
//# sourceMappingURL=main.js.map