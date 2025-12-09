import { Address } from './shipping';

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'canceled'
  | 'returned'
  | 'non-available';

export interface Order {
  orderUUID: string;
  customerUUID: string;
  status: OrderStatus;
  orderDate: string; // ISO date string
  totalAmount: number;
  items: Array<{
    productUUID: string;
    quantity: number;
    pricePerUnit: number;
  }>;
  discount: number;
  tax: number;
  shippingAddress: Address;
  billingAddress: Address;
}
