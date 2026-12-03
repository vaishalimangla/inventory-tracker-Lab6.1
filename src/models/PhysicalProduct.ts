import { Product } from "./Product.js";
import type { DiscountableProduct } from "./DiscountableProduct.js";


export class PhysicalProduct extends Product {
    private _weight: number;

    constructor(sku: string, name: string, price: number, weight: number) {
        super(sku, name, price);
        this._weight = weight;
    }

    get weight(): string {
        return `${this._weight} kg`;
    }

    public displayDetails(): string {
        return super.displayDetails() + ` It weighs ${this.weight} kg.`;
    }

    protected getPriceWithTax(): number {
        return (super.price + super.price * .1);
    }
    applyDiscount(discountPercentage: number): void {
        const discountAmount = this.price * (discountPercentage / 100);
        this.price -= discountAmount;
        console.log(`Discount of ${discountPercentage}% applied. New price: $${this.price}`);
    }

}