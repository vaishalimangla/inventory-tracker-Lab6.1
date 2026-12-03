import { Product } from "./Product.js";
export class PhysicalProduct extends Product {
    _weight;
    constructor(sku, name, price, weight) {
        super(sku, name, price);
        this._weight = weight;
    }
    get weight() {
        return `${this._weight} kg`;
    }
    displayDetails() {
        return super.displayDetails() + ` It weighs ${this.weight} kg.`;
    }
    getPriceWithTax() {
        return (super.price + super.price * .1);
    }
    applyDiscount(discountPercentage) {
        const discountAmount = this.price * (discountPercentage / 100);
        this.price -= discountAmount;
    }
}
//# sourceMappingURL=PhysicalProduct.js.map