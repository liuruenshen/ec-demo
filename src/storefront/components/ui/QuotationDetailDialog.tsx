import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { QuotationDetail } from './QuotationDetail';
import { QuotationMessages } from './QuotationMessages';

export interface QuotationDetailDialogProps {
  open: boolean;
  quotationUUID: string;
  onClose: () => Promise<void>;
  goToLastSupplierReply?: boolean;
  goToReplyMessageInput?: boolean;
}

export function QuotationDetailDialog({
  open,
  quotationUUID,
  onClose,
  goToLastSupplierReply = false,
  goToReplyMessageInput = false,
}: QuotationDetailDialogProps) {
  return (
    <Dialog
      open={open}
      fullWidth={true}
      maxWidth="lg"
      onClose={() => void onClose()}
    >
      <DialogTitle className="p-4 text-center">詢價單</DialogTitle>
      <DialogContent className="flex h-full w-full flex-col gap-8">
        <QuotationDetail quotationUUID={quotationUUID} />
        <QuotationMessages
          quotationUUID={quotationUUID}
          goToLastSupplierReply={goToLastSupplierReply}
          goToReplyMessageInput={goToReplyMessageInput}
        />
      </DialogContent>
    </Dialog>
  );
}
