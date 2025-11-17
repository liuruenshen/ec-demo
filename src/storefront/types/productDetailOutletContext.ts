import { LoginOutletContext } from './loginOutletContext';

export interface QuotationDetailForm {
  quantity: number;
  quotationDetail: string;
  contactInfo: string;
  other: string;
}

export interface ProductDetailOutletContext extends LoginOutletContext {
  productId: string;
  open: boolean;
  cancelHandler: () => Promise<void>;
  submitHandler: (detail: QuotationDetailForm) => Promise<void>;
}

export interface QuotationDetailOutletContext extends LoginOutletContext {
  quotationUUID?: string;
  open: boolean;
  closeHandler: () => Promise<void>;
}
