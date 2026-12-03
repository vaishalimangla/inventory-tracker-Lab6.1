export declare class Product {
    private _sku;
    name: string;
    protected _price: number;
    constructor(sku: string, name: string, price: number);
    get sku(): string;
    set sku(newSku: string);
    get price(): number;
    set price(pretaxPrice: number);
    displayDetails(): string;
    protected getPriceWithTax(taxRate: number): number;
}
//# sourceMappingURL=Product.d.ts.map