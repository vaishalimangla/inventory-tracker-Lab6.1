export class Product {
    _sku;
    name;
    _price;
    constructor(sku, name, price) {
        this._sku = sku;
        this.name = name;
        this._price = price;
    }
    get sku() {
        return this._sku;
    }
    set sku(newSku) {
        this._sku = newSku;
    }
    get price() {
        return this._price;
    }
    set price(pretaxPrice) {
        if (pretaxPrice < 0) {
            throw new Error("Price cannot be negative.");
        }
        this._price = pretaxPrice;
    }
    displayDetails() {
        return `${this.name} (SKU: ${this.sku}) costs $${this.price}.`;
    }
    getPriceWithTax(taxRate) {
        return this.price * (1 + taxRate);
    }
}
//# sourceMappingURL=Product.js.map