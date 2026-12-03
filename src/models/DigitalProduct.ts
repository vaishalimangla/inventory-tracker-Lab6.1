import { Product } from "./Product.js";

export class DigitalProduct extends Product {
  private _fileSize: number;

  constructor(sku: string, name: string, price: number, fileSize: number) {
    super(sku, name, price);
    this._fileSize = fileSize;
  }

  getPriceWithTax(): number {
    return this.price;
  }
  
  get fileSize(): string {
    return `${this._fileSize} MB`;
  }
  public displayDetails(): string {
        return super.displayDetails() + ` It has a file size of ${this.fileSize}.`;
    }
}
