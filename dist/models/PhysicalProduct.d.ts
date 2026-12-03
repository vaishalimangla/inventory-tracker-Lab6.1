import { Product } from "./Product.js";
export declare class PhysicalProduct extends Product {
    private _weight;
    constructor(sku: string, name: string, price: number, weight: number);
    get weight(): string;
    displayDetails(): string;
    protected getPriceWithTax(): number;
    applyDiscount(discountPercentage: number): void;
}
//# sourceMappingURL=PhysicalProduct.d.ts.map