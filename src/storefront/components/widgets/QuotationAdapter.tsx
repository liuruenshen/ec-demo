import { useQuotationMatch } from '@/storefront/hooks/useQuotationMatch';
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { ProductDetailDialog } from '../ui/ProductDetailDialog';
import { QuotationDetailDialog } from '../ui/QuotationDetailDialog';

export function QuotationAdapter() {
  const { quotation, productId, segment } = useQuotationMatch();
  const [params] = useSearchParams();
  const lastSupplierReply = params.get('last-supplier-reply') === 'true';
  const goToReplyMessageInput =
    params.get('goto-reply-message-input') === 'true';
  const navigate = useNavigate();

  const [context, setContext] = useState({
    open: false,
    closeHandler: async () => {
      await navigate('/storefront/quotation-list');
    },
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setContext((prev) => {
      return {
        ...prev,
        open: !!quotation?.quotationUUID,
        quotationUUID: quotation?.quotationUUID,
      };
    });
  }, [quotation?.quotationUUID]);

  if (segment === 'product' && productId) {
    return (
      <ProductDetailDialog
        productId={productId}
        onClose={context.closeHandler}
        open={context.open}
      />
    );
  }

  if (segment === 'quotation' && quotation) {
    return (
      <QuotationDetailDialog
        quotationUUID={quotation.quotationUUID}
        onClose={context.closeHandler}
        open={context.open}
        goToLastSupplierReply={lastSupplierReply}
        goToReplyMessageInput={goToReplyMessageInput}
      />
    );
  }

  return null;
}
