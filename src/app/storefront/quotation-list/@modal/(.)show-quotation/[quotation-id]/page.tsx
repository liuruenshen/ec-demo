import { getQuotationByUUID } from '@/model/quotations';
import { QuotationDetailDialog } from '@/storefront/components/ui/QuotationDetailDialog';

export interface QuotationDetailDialogProps {
  params: Promise<{
    'quotation-id': string;
  }>;
  searchParams: Promise<{
    'last-supplier-reply'?: boolean;
    'goto-reply-message-input'?: boolean;
  }>;
}

export default async function PageQuotationDetailDialog({
  params,
  searchParams,
}: QuotationDetailDialogProps) {
  const { 'quotation-id': quotationUUID } = await params;
  const quotationDetail = await getQuotationByUUID(quotationUUID);
  const {
    'last-supplier-reply': goToLastSupplierReply,
    'goto-reply-message-input': goToReplyMessageInput,
  } = await searchParams;

  if (!quotationDetail) {
    return <div>Quotation not found</div>;
  }

  return (
    <QuotationDetailDialog
      quotationDetail={quotationDetail}
      goToLastSupplierReply={goToLastSupplierReply}
      goToReplyMessageInput={goToReplyMessageInput}
    />
  );
}
