import { getProduct, getProductChunks } from '@/model/products';
import { ProductDetail } from '@/storefront/components/ui/ProductDetail';
import { ProductSearchParams } from '@/storefront/types/pages';
import { Product } from '@/storefront/types/product';

interface ProductDetailPageProps {
  params: Promise<{ 'product-id': string }>;
  searchParams: ProductSearchParams;
}

export default async function ProductDetailPage({
  params,
  searchParams,
}: ProductDetailPageProps) {
  const { 'product-id': productId } = await params;
  const product = getProduct(productId) as Product;

  const {
    keyword,
    page,
    'sort-order': sortOrder,
    'sort-by': sortBy,
  } = await searchParams;

  const { products, pageSize } = getProductChunks({
    keyword: keyword ? keyword.toLocaleLowerCase() : '',
    category: '',
    chunkNumber: page ? Number(page) - 1 : 0,
    sortBy,
    sortOrder,
  });

  if (!product) {
    // Handle the case where the product is not found
    return <div>Product not found</div>;
  }

  return (
    <ProductDetail
      productDetail={product}
      products={products}
      pageSize={pageSize}
    />
  );
}
