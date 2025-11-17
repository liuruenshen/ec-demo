import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { ProductDetail } from './ProductDetail';

export interface ProductDetailDialogProps {
  open: boolean;
  productId: string;
  onClose: () => Promise<void>;
}

export function ProductDetailDialog({
  open,
  productId,
  onClose,
}: ProductDetailDialogProps) {
  return (
    <Dialog
      open={open}
      fullWidth={true}
      maxWidth="lg"
      onClose={() => void onClose()}
    >
      <DialogTitle className="p-4 text-center">產品名細</DialogTitle>
      <DialogContent className="h-full w-full p-4">
        <ProductDetail productId={productId} showProductsGrid={false} />
      </DialogContent>
    </Dialog>
  );
}
