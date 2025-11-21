'use client';

import { QuotationDetail as QuotationDetailType } from '@/storefront/types/quotation';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useRouter } from 'next/navigation';
import { QuotationDetail } from './QuotationDetail';
import { QuotationMessages } from './QuotationMessages';

export interface QuotationDetailDialogProps {
  quotationDetail: QuotationDetailType;
  goToLastBuyerReply?: boolean;
  goToReplyMessageInput?: boolean;
}

export function QuotationDetailDialog({
  quotationDetail,
  goToLastBuyerReply = false,
  goToReplyMessageInput = false,
}: QuotationDetailDialogProps) {
  const router = useRouter();

  return (
    <Dialog
      open={true}
      fullWidth={true}
      maxWidth="lg"
      onClose={() => {
        router.back();
      }}
    >
      <DialogTitle className="p-4 text-center">詢價單</DialogTitle>
      <DialogContent className="flex h-full w-full flex-col gap-8">
        <QuotationDetail quotationDetail={quotationDetail} />
        <QuotationMessages
          quotationDetail={quotationDetail}
          goToLastBuyerReply={goToLastBuyerReply}
          goToReplyMessageInput={goToReplyMessageInput}
        />
      </DialogContent>
    </Dialog>
  );
}
