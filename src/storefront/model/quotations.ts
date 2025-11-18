import { format } from 'date-fns';
import { QuotationDetail, QuotationItems } from '../types/quotation';

export function getQuotations() {
  const quotations = window.localStorage.getItem('quotationItems') || '[]';

  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return JSON.parse(quotations) as QuotationItems;
  } catch {
    return [];
  }
}

export function saveQuotation(quotation: QuotationDetail) {
  const quotations = getQuotations();
  const existingIndex = quotations.findIndex(
    (item) => item.quotationUUID === quotation.quotationUUID,
  );

  if (existingIndex !== -1) {
    quotations[existingIndex] = quotation;
  } else {
    quotations.push(quotation);
  }

  window.localStorage.setItem('quotationItems', JSON.stringify(quotations));
}

export function getQuotationByUUID(quotationUUID: string) {
  const quotations = getQuotations();
  return quotations.find(
    (quotation) => quotation.quotationUUID === quotationUUID,
  );
}

export function saveQuotationMessage(message: string, quotationUUID: string) {
  const quotation = getQuotationByUUID(quotationUUID);
  if (!quotation) {
    return;
  }
  const newQuotation: QuotationDetail = {
    ...quotation,
    messages: [
      ...(quotation.messages || []),
      {
        content: message,
        source: 'buyer',
        date: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
      },
    ],
  };

  saveQuotation(newQuotation);
}
