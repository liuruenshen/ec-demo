import { ProductDetailLayout } from '@/storefront/layouts/ProductDetail';
import { getFilterInfo } from './filterUtils';

interface LayoutProductFilterProps {
  children: React.ReactNode;
  params: Promise<{ filter: string }>;
}

export default async function LayoutProductFilter({
  children,
  params,
}: LayoutProductFilterProps) {
  const {
    products,
    pageSize,
    categories,
    sortBy,
    sortOrder,
    keyword,
    page,
    category,
    filter,
  } = await getFilterInfo(params);

  return (
    <ProductDetailLayout
      products={products}
      pageSize={pageSize}
      categories={Array.from(categories)}
      sortBy={sortBy}
      sortOrder={sortOrder}
      keyword={keyword}
      page={page}
      category={category}
      filter={filter}
    >
      {children}
    </ProductDetailLayout>
  );
}
