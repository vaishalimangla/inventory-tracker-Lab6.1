import { Product } from "./Product.js";
export declare class DigitalProduct extends Product {
    private _fileSize;
    constructor(sku: string, name: string, price: number, fileSize: number);
    getPriceWithTax(): number;
    get fileSize(): string;
    displayDetails(): string;
}
//# sourceMappingURL=DigitalProduct.d.ts.map