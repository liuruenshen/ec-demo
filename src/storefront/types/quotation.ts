export interface QuotationMessage {
  content: string;
  source: 'buyer' | 'supplier';
  date: string;
}

export type QuotationState =
  | 'pending'
  | 'in-progress'
  | 'buyer-accepted'
  | 'supplier-accepted'
  | 'buyer-rejected'
  | 'supplier-rejected';

export interface QuotationStateRecord {
  state: QuotationState;
  date: string;
}

export interface QuotationDetailForm {
  quantity: number;
  quotationDetail: string;
  contactInfo: string;
  other: string;
  state: QuotationStateRecord[];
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
