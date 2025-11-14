import { ProductDetail as ProductDetailCmp } from '@/storefront/components/ui/ProductDetail';
import { useMatch } from 'react-router';

export function ProductDetail() {
  const matches = useMatch('/storefront/product-detail/:productId');

  if (!matches || !matches.params?.productId) {
    return (
      <div className="w-full bg-red-500 p-4 text-center text-white">
        產品不存在
      </div>
    );
  }

  return <ProductDetailCmp productId={matches.params.productId} />;
}
