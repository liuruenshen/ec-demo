'use client';

import { useClientRouting } from '@/hooks/useClientRouting';
import { Product } from '@/storefront/types/product';
import { decodeSearchParams, encodeSearchParams } from '@/utils/searchParam';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';

interface ProductCardProps {
  imgUrl: string;
  productName: string;
  manufacturer: string;
  dimension: string;
  weight: string;
  productId: string;
  active?: boolean;
}

function ProductCard({
  imgUrl,
  productName,
  manufacturer,
  dimension,
  weight,
  productId,
  active,
}: ProductCardProps) {
  const { routingFunction } = useClientRouting();

  function onError(event: React.SyntheticEvent<HTMLImageElement, Event>) {
    event.currentTarget.style.visibility = 'hidden';
  }

  function onClickCard() {
    routingFunction({ productId });
  }

  return (
    <Paper
      data-active={!!active}
      onClick={onClickCard}
      className="flex h-full flex-col items-start gap-2 p-1 hover:cursor-pointer hover:outline-2 hover:outline-amber-200 [&[data-active=true]]:!bg-orange-100"
    >
      <img
        className="m-auto max-h-75 w-full max-w-75 min-w-40"
        src={imgUrl}
        onError={onError}
      ></img>
      <div className="flex flex-col items-start gap-2 p-3">
        <div className="text-lg font-bold">{productName}</div>
        <div className="text-base font-semibold">{manufacturer}</div>
        <div className="text-sm">
          {dimension} | {weight}
        </div>
      </div>
    </Paper>
  );
}

interface ProductsGridProps {
  products: Product[];
  pageSize: number;
  page: string;
  pager?: boolean;
  activeProductId?: string;
}

export function ProductsGrid({
  products,
  pageSize,
  page,
  pager = true,
  activeProductId,
}: ProductsGridProps) {
  const { routeInfo, routingFunction } = useClientRouting();

  return (
    <div className="flex w-full flex-col items-stretch gap-8">
      <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
        {products.map((product, index) => (
          <ProductCard
            key={`product-${product.name}-${index}`}
            imgUrl={product.url ?? ''}
            productName={product.name}
            manufacturer={product.supplierName}
            dimension={product.dimension}
            weight={product.weight}
            productId={product.productUUID}
            active={activeProductId === product.productUUID}
          />
        ))}
      </div>
      {pager ? (
        <Pagination
          classes={{ root: 'flex justify-center' }}
          shape="rounded"
          size="large"
          page={Number(page)}
          count={pageSize}
          onChange={(_, page) => {
            const query = new URLSearchParams(
              decodeSearchParams(routeInfo.filter ?? ''),
            );
            query.set('page', page.toString());
            routingFunction({ filter: encodeSearchParams(query) });
          }}
        />
      ) : null}
    </div>
  );
}
