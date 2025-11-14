export interface QuotationDetail {
  quantity: number;
  productId: string;
  quotationDetail: string;
  contactInfo: string;
  other: string;
}

export function useRequestQuotation() {
  return {
    submit(this: void, detail: QuotationDetail) {},
  };
}
