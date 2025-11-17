import { useMatch } from 'react-router';
import { ProductMenu } from '../components/ui/ProductMenu';
import { ProductsGrid } from '../components/widgets/ProductGrid';

export function Products() {
  const p = useMatch('/storefront/products/:category');

  return (
    <div className="relative mt-4 grid h-full w-full grid-cols-[20%_1fr] items-start justify-items-center gap-6 lg:grid-cols-[15%_1fr]">
      <ProductMenu category={p?.params.category} />
      <ProductsGrid category={p?.params.category} />
    </div>
  );
}
