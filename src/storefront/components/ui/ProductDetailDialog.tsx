'use client';

import { Product } from '@/storefront/types/product';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useRouter } from 'next/navigation';
import { ProductDetail } from './ProductDetail';

export interface ProductDetailDialogProps {
  productDetail: Product;
  hideProductActions?: boolean;
  hideProductGrid?: boolean;
}

export function ProductDetailDialog({
  productDetail,
  hideProductActions = false,
}: ProductDetailDialogProps) {
  const router = useRouter();

  function onClose() {
    router.back();
  }

  return (
    <Dialog open={true} fullWidth={true} maxWidth="lg" onClose={onClose}>
      <DialogTitle className="p-4 text-center">產品名細</DialogTitle>
      <DialogContent className="h-full w-full p-4">
        <ProductDetail
          productDetail={productDetail}
          hideProductActions={hideProductActions}
          filter=""
        />
      </DialogContent>
    </Dialog>
  );
}
