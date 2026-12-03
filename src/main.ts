import { Product } from "./models/Product.js";
import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { sortByPrice, sortByName } from "./utils/productSorter.js";
import { applyBulkDiscountsToInventory } from "./utils/bulkDiscount.js";

// Create instances of PhysicalProduct and DigitalProduct
const laptop = new PhysicalProduct("P101", "Wireless Mechanical Keyboard", 120.0, 0.85);
const ebook = new DigitalProduct("D202", "TypeScript Design Patterns E-Book", 35.0, 15);
laptop.applyDiscount(10); // Apply a 10% discount to the physical product

// Store them in a typed Product array
const products: Product[] = [laptop, ebook];

// Loop through each product to display details and final price with tax
for (const product of products) {
    console.log(product.displayDetails());
    const finalPrice = calculateTax(product);
    console.log(`Final Price (with tax): $${finalPrice.toFixed(2)}`);
    console.log("-----------------------------------");
}


// Sort by price (lowest to highest)
const sortedByPrice = sortByPrice(products, "asc");

// Sort by name (A to Z)
const sortedByName = sortByName(products, "asc");

for (const product of sortedByPrice) {
  console.log(product.displayDetails());
}

///////////////////////////////////////////////////////////////////////
/////////implementing bulk disclounts for physical products////////////
///////////////////////////////////////////////////////////////////////

const bulkKeyboards = new PhysicalProduct("P101", "Mechanical Keyboard", 120.0, 0.85, 12); // Qualifies (qty >= 10)
const heavyDesk = new PhysicalProduct("P102", "Standing Desk", 450.0, 25.0, 1); // Qualifies (weight >= 5)
const ebook = new DigitalProduct("D202", "TypeScript Guide", 35.0, 15); // Ignored (DigitalProduct)

const products = [bulkKeyboards, heavyDesk, ebook];

// Apply 15% bulk discount to qualifying physical products
applyBulkDiscountsToInventory(products, 10, 5, 15);

for (const product of products) {
  console.log(product.displayDetails());
  console.log(`Final Price (with tax): $${calculateTax(product).toFixed(2)}`);
}