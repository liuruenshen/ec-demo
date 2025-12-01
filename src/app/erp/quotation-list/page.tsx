import { QuotationGrid } from '@/erp/components/widgets/QuotationGrid';
import {
  getAuthenticationInfo,
  getLoginTokenFromCookie,
} from '@/model/authentication';
import { getProductsMap } from '@/model/products';
import { getRequestOfQuotations } from '@/model/quotations';
import { encodeUrl } from '@/utils/urlEncoder';
import { redirect } from 'next/dist/client/components/navigation';

export default async function QuotationList() {
  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authData = await getAuthenticationInfo(loginToken);
  const productsMap = getProductsMap();

  if (!authData) {
    const url = encodeUrl(['/erp/quotation-list']);
    redirect(`/storefront/login?redirect=${url}`);
  }
  const quotations =
    (await getRequestOfQuotations({
      supplierUUID:
        authData.erpUserInfo?.organizationUUID ?? authData.organizationUUID,
    })) ?? []; // Verify organization exists

  return (
    <QuotationGrid
      organizationUUID={authData.organizationUUID}
      quotationItems={quotations}
      productsMap={productsMap}
    />
  );
}
