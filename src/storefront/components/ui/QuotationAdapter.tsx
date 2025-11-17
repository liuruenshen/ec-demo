import { getQuotationByUUID } from '@/storefront/model/quotations';
import { QuotationDetailOutletContext } from '@/storefront/types/productDetailOutletContext';
import { useMatch, useOutletContext } from 'react-router';
import { ProductDetailDialog } from './ProductDetailDialog';

export function QuotationAdapter() {
  const showProductMatch = useMatch(
    '/storefront/quotation-list/show-product/:quotationId',
  );
  const context = useOutletContext<QuotationDetailOutletContext>();

  const quotationId = showProductMatch?.params.quotationId;
  const quotation = getQuotationByUUID(quotationId || '');
  const productId = quotation ? quotation.productId : null;

  if (showProductMatch && productId) {
    return (
      <ProductDetailDialog
        productId={productId}
        onClose={context.closeHandler}
        open={context.open}
      />
    );
  }

  return null;
}
