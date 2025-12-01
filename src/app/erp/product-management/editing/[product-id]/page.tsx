import { ProductEditing } from '@/erp/components/widgets/ProductEditing';
import {
  getAuthenticationInfo,
  getLoginTokenFromCookie,
} from '@/model/authentication';
import { getProduct } from '@/model/products';
import { encodeUrl } from '@/utils/urlEncoder';
import { redirect } from 'next/navigation';

interface ProductEditingPageProps {
  params: Promise<{ 'product-id': string }>;
}

export default async function PageProductEditing({
  params,
}: ProductEditingPageProps) {
  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authData = await getAuthenticationInfo(loginToken);

  const { 'product-id': productId } = await params;

  if (!authData) {
    const url = encodeUrl([`/erp/product-management/editing/${productId}`]);
    redirect(`/storefront/login?redirect=${url}`);
  }

  const product = getProduct(productId);

  if (!product) {
    redirect('/erp/product-management');
  }

  return (
    <div className="flex h-full w-full items-start justify-center">
      <ProductEditing product={product} />
    </div>
  );
}
