import { ProductDetail } from '@/erp/components/ui/ProductDetail';
import {
  getAuthenticationInfo,
  getLoginTokenFromCookie,
} from '@/model/authentication';
import { getProduct } from '@/model/products';
import { getQuotationByUUID } from '@/model/quotations';
import { redirect } from 'next/navigation';

interface PageShowProductProps {
  params: Promise<{ 'quotation-id': string }>;
}

export default async function PageShowProduct({
  params,
}: PageShowProductProps) {
  const { 'quotation-id': quotationId } = await params;
  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authData = await getAuthenticationInfo(loginToken);

  if (!authData) {
    redirect('/storefront/login');
  }

  const quotation = await getQuotationByUUID(quotationId);
  const product = quotation ? getProduct(quotation.productId) : undefined;

  return <ProductDetail product={product} />;
}
