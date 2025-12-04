import { getLoginTokenFromCookie } from '@/model/authentication';
import { RequestForQuotation } from '@/storefront/components/widgets/RequestForQuotation';
import { encodeUrl } from '@/utils/urlEncoder';
import { redirect } from 'next/navigation';

interface PageQuotationProps {
  params: Promise<{ 'product-id': string; filter: string }>;
}

export default async function PageQuotation({ params }: PageQuotationProps) {
  const { 'product-id': productId, filter } = await params;
  const loginToken = await getLoginTokenFromCookie();

  if (!loginToken) {
    redirect(
      `/storefront/login?redirect=${encodeUrl([
        `/storefront/products/${filter}/${productId}`,
        `/storefront/products/${filter}/${productId}/quotation`,
      ])}`,
    );
  }

  return <RequestForQuotation productId={productId} />;
}
