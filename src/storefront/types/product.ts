export type ProductCharacteristicValue = string | string[] | number | number[];
export type ProductCharacteristic = Record<string, ProductCharacteristicValue>;
export type ShippingMethod = 'Air' | 'Sea' | 'Road' | 'Express';

export interface Product {
  productUUID: string;
  name: string;
  weight: string;
  dimension: string;
  supplierName: string;
  manufacturingDate?: string;
  shippingMethods: ShippingMethod[] | ShippingMethod;
  url: string;
  images: string[];
  category: string;
  characteristics: ProductCharacteristic;
  priceRanges: number[];
  currency: string;
  supplierUUID: string;
}
