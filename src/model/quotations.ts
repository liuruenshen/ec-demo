import { QuotationDetail, QuotationItems } from '@/storefront/types/quotation';
import { format } from 'date-fns';

export function getQuotations() {
  const quotations = window.localStorage.getItem('quotationItems') || '[]';

  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return JSON.parse(quotations) as QuotationItems;
  } catch {
    return [];
  }
}

interface GetRequestOfQuotationsParams {
  supplierUUID: string;
}

export function getRequestOfQuotations({
  supplierUUID,
}: GetRequestOfQuotationsParams) {
  const quotations = window.localStorage.getItem('quotationItems') || '[]';

  try {
    const items = JSON.parse(quotations) as QuotationItems;
    return items.filter(
      (item) => item.supplierUUID === supplierUUID,
    ) as QuotationItems;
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

export function saveQuotationMessage(
  message: string,
  quotationUUID: string,
  source: 'buyer' | 'supplier',
) {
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
        source,
        date: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
      },
    ],
  };

  saveQuotation(newQuotation);
}
