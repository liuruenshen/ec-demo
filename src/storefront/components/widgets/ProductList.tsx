'use client';

import { useClientRouting } from '@/hooks/useClientRouting';
import { Product } from '@/storefront/types/product';
import { decodeSearchParams, encodeSearchParams } from '@/utils/searchParam';
import Pagination from '@mui/material/Pagination';
import { ProductsGrid } from './ProductGrid';

interface ProductsListProps {
  initialProducts: Product[];
  pageSize: number;
  page: string;
}

export function ProductList({
  initialProducts,
  pageSize,
  page,
}: ProductsListProps) {
  const { routingFunction, routeInfo } = useClientRouting();
  const activeProductId = routeInfo.productId as string | undefined;

  return (
    <div className="relative h-full w-full">
      <div className="absolute top-0 right-0 bottom-10 left-0 overflow-scroll px-2 py-1 [scrollbar-color:#969696_transparent] [scrollbar-width:thin]">
        <ProductsGrid
          products={initialProducts}
          pageSize={pageSize}
          pager={false}
          page={page}
          activeProductId={activeProductId}
        />
      </div>
      <div className="absolute right-0 bottom-0 left-0 flex justify-center">
        <Pagination
          size="small"
          count={pageSize}
          siblingCount={0}
          boundaryCount={1}
          page={Number(page)}
          onChange={(_, page) => {
            const query = new URLSearchParams(
              decodeSearchParams(routeInfo.filter ?? ''),
            );
            query.set('page', page.toString());
            routingFunction({ filter: encodeSearchParams(query) });
          }}
        ></Pagination>
      </div>
    </div>
  );
}
