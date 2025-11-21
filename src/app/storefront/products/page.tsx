import { getCategories, getProductChunks } from '@/model/products';
import { ProductMenu } from '@/storefront/components/ui/ProductMenu';
import { ProductsGrid } from '@/storefront/components/widgets/ProductGrid';
import { ProductSearchParams } from '@/storefront/types/pages';

interface PageProductsProps {
  searchParams: ProductSearchParams;
}

export default async function PageProducts({
  searchParams,
}: PageProductsProps) {
  const categories = getCategories();
  const {
    keyword,
    page,
    category,
    'sort-order': sortOrder,
    'sort-by': sortBy,
  } = await searchParams;
  const { products, pageSize } = getProductChunks({
    keyword: keyword ? keyword.toLocaleLowerCase() : '',
    category: category ? decodeURIComponent(category) : '',
    chunkNumber: page ? Number(page) - 1 : 0,
    sortBy,
    sortOrder,
  });

  return (
    <div className="relative mt-4 grid h-full w-full grid-cols-[20%_1fr] items-start justify-items-center gap-6 lg:grid-cols-[15%_1fr]">
      <ProductMenu categories={Array.from(categories)} />
      <ProductsGrid products={products} pageSize={pageSize} />
    </div>
  );
}
