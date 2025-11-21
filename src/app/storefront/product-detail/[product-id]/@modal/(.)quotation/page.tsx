import { getLoginTokenFromCookie } from '@/model/authentication';
import { RequestForQuotation } from '@/storefront/components/widgets/RequestForQuotation';
import { encodeUrl } from '@/utils/urlEncoder';
import { redirect } from 'next/navigation';

interface PageQuotationProps {
  params: Promise<{ 'product-id': string }>;
}

export default async function PageQuotation({ params }: PageQuotationProps) {
  const productId = (await params)['product-id'];
  const loginToken = await getLoginTokenFromCookie();

  if (!loginToken) {
    redirect(
      `/storefront/login?redirect=${encodeUrl([
        `/storefront/product-detail/${productId}`,
        `/storefront/product-detail/${productId}/quotation`,
      ])}`,
    );
  }

  return <RequestForQuotation productId={productId} />;
}
