import { useMatch } from 'react-router';
import { getQuotationByUUID } from '../../model/quotations';

export function useQuotationMatch() {
  const matches1 = useMatch(
    '/storefront/quotation-list/show-product/:quotationId',
  );
  const matches2 = useMatch(
    '/storefront/quotation-list/show-quotation/:quotationId',
  );

  const quotationId =
    matches1?.params.quotationId || matches2?.params.quotationId;
  const quotation = getQuotationByUUID(quotationId || '');
  const productId = quotation ? quotation.productId : null;

  return {
    quotation,
    productId,
    segment: matches1 ? 'product' : matches2 ? 'quotation' : null,
  };
}
