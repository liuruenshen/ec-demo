import { ProductDetail as ProductDetailCmp } from '@/storefront/components/ui/ProductDetail';
import { useEffect, useState } from 'react';
import { Outlet, useMatch, useNavigate } from 'react-router';
import { useRequestQuotation } from '../hooks/useRequestQuotation';
import {
  ProductDetailOutletContext,
  QuotationDetail,
} from '../types/productDetailOutletContext';

export function ProductDetail() {
  const matches = useMatch('/storefront/product-detail/:productId/*');
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { submit: submitQuotation } = useRequestQuotation();
  const productId = (matches && matches.params?.productId) ?? undefined;
  const wildcard = (matches && matches.params?.['*']) ?? undefined;

  useEffect(() => {
    if (productId && wildcard === 'quotation') {
      // eslint-disable-next-line
      if (!open) setOpen(true);
    } else if (open) {
      setOpen(false);
    }
  }, [productId, wildcard, open]);

  if (!productId) {
    return (
      <div className="w-full bg-red-500 p-4 text-center text-white">
        產品不存在
      </div>
    );
  }

  async function cancelHandler() {
    if (productId) {
      await navigate(`/storefront/product-detail/${productId}`);
    }
  }

  async function submitHandler(detail: QuotationDetail) {
    if (productId) {
      submitQuotation({
        productId,
        ...detail,
      });

      await navigate(`/storefront/product-detail/${productId}`);
    }
  }

  const context: ProductDetailOutletContext = {
    productId,
    open,
    cancelHandler,
    submitHandler,
  };

  return (
    <>
      <Outlet context={context} />
      <ProductDetailCmp productId={productId} />
    </>
  );
}
