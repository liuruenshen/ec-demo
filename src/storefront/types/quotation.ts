export interface QuotationMessage {
  content: string;
  source: 'buyer' | 'supplier';
  date: string;
}

export interface QuotationDetailForm {
  quantity: number;
  quotationDetail: string;
  contactInfo: string;
  other: string;
}

export interface QuotationDetail extends QuotationDetailForm {
  productId: string;
  date: string;
  requestOrganizationUUID: string;
  supplierUUID: string;
  quotationUUID: string;
  messages: QuotationMessage[];
}

export type QuotationItems = QuotationDetail[];
