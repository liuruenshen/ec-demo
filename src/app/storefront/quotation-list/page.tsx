import { getLoginTokenFromCookie } from '@/model/authentication';
import { getProductsMap } from '@/model/products';
import { getQuotations } from '@/model/quotations';
import { QuotationGrid } from '@/storefront/components/widgets/QuotationGrid';
import { encodeUrl } from '@/utils/urlEncoder';
import { redirect } from 'next/navigation';

export default async function QuotationListPage() {
  const loginToken = await getLoginTokenFromCookie();

  if (!loginToken) {
    const url = encodeUrl(['/storefront/quotation-list']);
    redirect(`/storefront/login?redirect=${url}`);
  }

  const quotations = await getQuotations();
  const productsMap = getProductsMap();

  return <QuotationGrid quotations={quotations} productsMap={productsMap} />;
}
