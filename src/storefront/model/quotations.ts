import { QuotationItems } from '../types/quotation';

export function getQuotations() {
  const quotations = window.localStorage.getItem('quotationItems') || '[]';

  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return JSON.parse(quotations) as QuotationItems;
  } catch {
    return [];
  }
}

export function getQuotationByUUID(quotationUUID: string) {
  const quotations = getQuotations();
  return quotations.find(
    (quotation) => quotation.quotationUUID === quotationUUID,
  );
}
