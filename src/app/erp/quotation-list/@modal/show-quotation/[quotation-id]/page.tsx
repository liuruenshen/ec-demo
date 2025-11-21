import { QuotationDetailDialog } from '@/erp/components/ui/QuotationDetailDialog';
import { getQuotationByUUID } from '@/model/quotations';

export interface QuotationDetailDialogProps {
  params: Promise<{
    'quotation-id': string;
  }>;
  searchParams: Promise<{
    'last-buyer-reply'?: boolean;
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
    'last-buyer-reply': goToLastBuyerReply,
    'goto-reply-message-input': goToReplyMessageInput,
  } = await searchParams;

  if (!quotationDetail) {
    return <div>Quotation not found</div>;
  }

  return (
    <QuotationDetailDialog
      quotationDetail={quotationDetail}
      goToLastBuyerReply={goToLastBuyerReply}
      goToReplyMessageInput={goToReplyMessageInput}
    />
  );
}
