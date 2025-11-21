'use client';

import { Product } from '@/storefront/types/product';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

interface ProductCardProps {
  imgUrl: string;
  productName: string;
  manufacturer: string;
  dimension: string;
  weight: string;
  productId: string;
}

function ProductCard({
  imgUrl,
  productName,
  manufacturer,
  dimension,
  weight,
  productId,
}: ProductCardProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function onError(event: React.SyntheticEvent<HTMLImageElement, Event>) {
    event.currentTarget.style.visibility = 'hidden';
  }

  function onClickCard() {
    const urlSearchParams = new URLSearchParams(searchParams ?? undefined);
    router.push(
      `/storefront/product-detail/${productId}?${urlSearchParams.toString()}`,
    );
  }

  return (
    <Paper
      onClick={onClickCard}
      className="flex h-full flex-col items-start gap-2 p-1 hover:cursor-pointer hover:outline-2 hover:outline-amber-200"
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
}

export function ProductsGrid({ products, pageSize }: ProductsGridProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const path = usePathname();
  const currentPage = Number(searchParams?.get('page') ?? '1');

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
          />
        ))}
      </div>
      <Pagination
        classes={{ root: 'flex justify-center' }}
        shape="rounded"
        size="large"
        page={currentPage}
        count={pageSize}
        onChange={(_, page) => {
          const urlSearchParams = new URLSearchParams(
            searchParams ?? undefined,
          );
          urlSearchParams.set('page', page.toString());
          router.push(`${path}?${urlSearchParams.toString()}`);
        }}
      />
    </div>
  );
}
