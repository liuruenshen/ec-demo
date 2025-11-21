import { getProduct } from '@/model/products';
import { ProductDetailDialog } from '@/storefront/components/ui/ProductDetailDialog';

export interface PageProductDetailProps {
  params: Promise<{ 'product-id': string }>;
}

export default async function PageProductDetail({
  params,
}: PageProductDetailProps) {
  const productId = (await params)['product-id'];
  const productDetail = getProduct(productId);

  if (!productDetail) {
    return <div>Product not found</div>;
  }

  return (
    <ProductDetailDialog
      productDetail={productDetail}
      hideProductActions={true}
      hideProductGrid={true}
    />
  );
}
