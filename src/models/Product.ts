export class Product {
    private _sku: string;
    public name: string;
    protected _price: number;

    constructor(sku: string, name: string, price: number) {
        this._sku = sku;
        this.name = name;
        this._price = price;
    }

    get sku(): string {
        return this._sku;
    }

    set sku(newSku: string) {
        this._sku = newSku;
    }

    get price(): number {
        return this._price;
    }

    set price(pretaxPrice: number) {
        if (pretaxPrice < 0) {
            throw new Error("Price cannot be negative.");
        }
        this._price = pretaxPrice;
    }

    public displayDetails(): string {
        return `${this.name} (SKU: ${this.sku}) costs $${this.price}.`;
    }
    protected getPriceWithTax(taxRate: number): number {
        return this.price * (1 + taxRate);
    }
}