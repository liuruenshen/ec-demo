export interface Product {
  productUUID: string;
  name: string;
  weight: string;
  dimension: string;
  supplierName: string;
  manufacturingDate: string;
  shippingMethods: string[];
  url: string;
  category: string;
  characteristics: {
    type: any;
    coolingType: any;
    dimensions: any;
  };
  priceRanges: number[];
  currency: string;
  supplierUUID: string;
}
