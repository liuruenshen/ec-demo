import { ProductEditing } from '@/erp/components/widgets/ProductEditing';
import {
  getAuthenticationInfo,
  getLoginTokenFromCookie,
} from '@/model/authentication';
import { Product } from '@/storefront/types/product';
import { encodeUrl } from '@/utils/urlEncoder';
import { redirect } from 'next/navigation';

export default async function HeaderProductManagementNew() {
  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authData = await getAuthenticationInfo(loginToken);

  if (!authData) {
    const url = encodeUrl(['/erp/product-management/new']);
    redirect(`/storefront/login?redirect=${url}`);
  }

  const product: Product = {
    productUUID: crypto.randomUUID(),
    name: '',
    weight: '',
    dimension: '',
    supplierName: '',
    manufacturingDate: '',
    shippingMethods: [],
    url: '',
    images: [],
    category: '',
    characteristics: {},
    priceRanges: [],
    currency: '',
    supplierUUID:
      authData.erpUserInfo?.organizationUUID ?? authData.organizationUUID,
  };

  return (
    <div className="flex h-full w-full items-start justify-center">
      <ProductEditing product={product} />
    </div>
  );
}
