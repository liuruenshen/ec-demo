import { ProductsGrid } from '@/erp/components/widgets/ProductGrid';
import {
  getAuthenticationInfo,
  getLoginTokenFromCookie,
} from '@/model/authentication';
import { getProductsBySupplier } from '@/model/products';
import { redirect } from 'next/navigation';

export default async function PageProductManagement() {
  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authData = await getAuthenticationInfo(loginToken);

  if (!authData) {
    redirect('/storefront/login');
  }

  const organizationUUID =
    authData.erpUserInfo?.organizationUUID || authData?.organizationUUID;

  const products = getProductsBySupplier(organizationUUID);
  return (
    <ProductsGrid products={products} organizationUUID={organizationUUID} />
  );
}
