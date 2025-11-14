export interface QuotationDetail {
  quantity: number;
  quotationDetail: string;
  contactInfo: string;
  other: string;
}

export interface ProductDetailOutletContext {
  productId: string;
  open: boolean;
  cancelHandler: () => Promise<void>;
  submitHandler: (detail: QuotationDetail) => Promise<void>;
}
