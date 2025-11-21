'use client';

import { QuotationDetail } from '@/storefront/types/quotation';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useRouter } from 'next/navigation';
import { QuotationDetailWithMessage } from './QuotationDetailWithMessage';

export interface QuotationDetailDialogProps {
  quotationDetail: QuotationDetail;
  goToLastSupplierReply?: boolean;
  goToReplyMessageInput?: boolean;
}

export function QuotationDetailDialog({
  quotationDetail,
  goToLastSupplierReply,
  goToReplyMessageInput,
}: QuotationDetailDialogProps) {
  const router = useRouter();

  const onClose = () => {
    router.back();
  };

  return (
    <Dialog open={true} fullWidth={true} maxWidth="lg" onClose={onClose}>
      <DialogTitle className="p-4 text-center">詢價單</DialogTitle>
      <DialogContent className="flex h-full w-full flex-col gap-8">
        <QuotationDetailWithMessage
          quotationDetail={quotationDetail}
          goToLastSupplierReply={goToLastSupplierReply}
          goToReplyMessageInput={goToReplyMessageInput}
        />
      </DialogContent>
    </Dialog>
  );
}
