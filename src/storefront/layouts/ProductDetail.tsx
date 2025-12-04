'use client';

import { SortByField, SortOrder } from '@/model/products';
import Paper from '@mui/material/Paper';
import { usePathname } from 'next/navigation';
import { ProductMenu } from '../components/ui/ProductMenu';
import { ProductsGrid } from '../components/widgets/ProductGrid';
import { ProductList } from '../components/widgets/ProductList';
import { Product } from '../types/product';

const PRODUCT_DETAIL_REGEXP = /\/storefront\/products\/[^/]+\/[^/]+/;

interface ProductDetailLayoutProps {
  children: React.ReactNode;
  products: Product[];
  pageSize: number;
  categories: string[];
  sortBy: SortByField;
  sortOrder: SortOrder;
  keyword: string;
  page: string;
  category: string;
  filter: string;
}

export function ProductDetailLayout({
  children,
  products,
  pageSize,
  categories,
  sortBy,
  sortOrder,
  keyword,
  page,
  category,
}: ProductDetailLayoutProps) {
  const path = usePathname();

  if (PRODUCT_DETAIL_REGEXP.test(path ?? '')) {
    return (
      <div className="@container/pd m-0 h-full w-full p-0 py-2">
        <Paper
          elevation={0}
          className="product-detail-container grid w-full grid-cols-1 grid-rows-[min-content_min-content_1fr] items-stretch gap-4 p-0 @4xl/pd:grid-cols-[2fr_5fr] @4xl/pd:grid-rows-1 @6xl/pd:grid-cols-[2fr_3fr] @6xl/pd:gap-7 @xxl/pd:grid-cols-[14rem_3fr_4fr]"
        >
          <div className="product-grid-container relative hidden h-full w-full @xxl/pd:block">
            <ProductList
              initialProducts={products}
              pageSize={pageSize}
              page={page}
            />
          </div>
          {children}
        </Paper>
      </div>
    );
  }

  return (
    <div className="relative mt-4 grid h-full w-full grid-cols-[20%_1fr] items-start justify-items-center gap-6 lg:grid-cols-[15%_1fr]">
      <ProductMenu
        categories={Array.from(categories)}
        filter={{
          sortBy,
          sortOrder,
          keyword,
          page,
          category,
        }}
      />
      <ProductsGrid products={products} pageSize={pageSize} page={page} />
    </div>
  );
}
