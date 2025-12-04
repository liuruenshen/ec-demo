import { getProduct } from '@/model/products';
import { ProductDetail } from '@/storefront/components/ui/ProductDetail';
import { ProductSearchParams } from '@/storefront/types/pages';
import { Product } from '@/storefront/types/product';

interface ProductDetailPageProps {
  params: Promise<{ 'product-id': string; filter: string }>;
  searchParams: ProductSearchParams;
  children: React.ReactNode;
  modal: React.ReactNode;
}

export default async function ProductDetailPage({
  params,
  children,
  modal,
}: ProductDetailPageProps) {
  const { 'product-id': productId, filter } = await params;
  const product = getProduct(productId) as Product;

  if (!product) {
    // Handle the case where the product is not found
    return <div>Product not found</div>;
  }

  return (
    <>
      <ProductDetail productDetail={product} filter={filter} />
      {children}
      {modal}
    </>
  );
}
