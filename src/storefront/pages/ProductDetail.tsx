import { ProductDetail as ProductDetailCmp } from '@/storefront/components/ui/ProductDetail';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import { Outlet, useMatch, useNavigate, useOutletContext } from 'react-router';
import { getProduct } from '../../model/products';
import { useRequestQuotation } from '../hooks/useRequestQuotation';
import { LoginOutletContext } from '../types/loginOutletContext';
import {
  ProductDetailOutletContext,
  QuotationDetailForm,
} from '../types/productDetailOutletContext';

export function ProductDetail() {
  const matches = useMatch('/storefront/product-detail/:productId/*');
  const navigate = useNavigate();
  const { submit: submitQuotation } = useRequestQuotation();
  const loginContext = useOutletContext<LoginOutletContext>();

  const [open, setOpen] = useState(false);
  const productId = (matches && matches.params?.productId) ?? undefined;
  const wildcard = (matches && matches.params?.['*']) ?? undefined;
  const product = getProduct(productId || '');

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

  async function submitHandler(detail: QuotationDetailForm) {
    if (productId) {
      submitQuotation({
        productId,
        ...detail,
        supplierUUID: product?.supplierUUID || '',
        requestOrganizationUUID: loginContext.organizationUUID || '',
        date: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
        quotationUUID: crypto.randomUUID(),
        messages: [],
      });

      await navigate(`/storefront/product-detail/${productId}`);
    }
  }

  const context: ProductDetailOutletContext = {
    productId,
    open,
    cancelHandler,
    submitHandler,
    ...loginContext,
  };

  return (
    <>
      <Outlet context={context} />
      <ProductDetailCmp productId={productId} />
    </>
  );
}
