import { QuotationDetail, QuotationItems } from '../types/quotation';

export function useRequestQuotation() {
  return {
    submit(this: void, detail: QuotationDetail) {
      let quotationItems: QuotationItems = [];

      try {
        quotationItems = JSON.parse(
          window.localStorage.getItem('quotationItems') || '[]',
        ) as QuotationItems;
      } catch {
        quotationItems = [];
      }

      window.localStorage.setItem(
        'quotationItems',
        JSON.stringify([...quotationItems, detail]),
      );
    },
  };
}
