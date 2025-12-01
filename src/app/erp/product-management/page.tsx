import { ProductsGrid } from '@/erp/components/widgets/ProductGrid';
import {
  getAuthenticationInfo,
  getLoginTokenFromCookie,
} from '@/model/authentication';
import { getProductsBySupplier } from '@/model/products';
import { encodeUrl } from '@/utils/urlEncoder';
import { redirect } from 'next/navigation';

export default async function PageProductManagement() {
  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authData = await getAuthenticationInfo(loginToken);

  if (!authData) {
    const url = encodeUrl(['/erp/product-management']);
    redirect(`/storefront/login?redirect=${url}`);
  }

  const organizationUUID =
    authData.erpUserInfo?.organizationUUID || authData?.organizationUUID;

  const products = getProductsBySupplier(organizationUUID);
  return (
    <ProductsGrid products={products} organizationUUID={organizationUUID} />
  );
}
