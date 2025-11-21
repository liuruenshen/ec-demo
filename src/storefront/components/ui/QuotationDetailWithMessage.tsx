import { QuotationDetail as QuotationDetailType } from '@/storefront/types/quotation';
import { QuotationDetail } from './QuotationDetail';
import { QuotationMessages } from './QuotationMessages';

interface QuotationDetailWithMessageProps {
  quotationDetail: QuotationDetailType;
  goToLastSupplierReply?: boolean;
  goToReplyMessageInput?: boolean;
}

export function QuotationDetailWithMessage({
  quotationDetail,
  goToLastSupplierReply,
  goToReplyMessageInput,
}: QuotationDetailWithMessageProps) {
  return (
    <>
      <QuotationDetail quotationDetail={quotationDetail} />
      <QuotationMessages
        goToLastSupplierReply={goToLastSupplierReply}
        goToReplyMessageInput={goToReplyMessageInput}
        quotation={quotationDetail}
        quotationUUID={quotationDetail.quotationUUID}
      />
    </>
  );
}
