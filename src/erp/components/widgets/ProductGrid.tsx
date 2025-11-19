import { getProductsBySupplier } from '@/model/products';
import { LoginOutletContext } from '@/storefront/types/loginOutletContext';
import { camelCaseToTitle } from '@/utils/camelCaseToTitle';
import Paper from '@mui/material/Paper';
import { useOutletContext } from 'react-router';

interface ProductCardProps {
  imgUrl: string;
  productName: string;
  manufacturer: string;
  dimension: string;
  weight: string;
  productId: string;
  characteristics?: Record<string, unknown>;
}

function ProductCard({
  imgUrl,
  productName,
  manufacturer,
  dimension,
  weight,
  characteristics,
}: ProductCardProps) {
  function onError(event: React.SyntheticEvent<HTMLImageElement, Event>) {
    event.currentTarget.style.visibility = 'hidden';
  }

  const entries = Object.entries(characteristics || {}).map(([key, value]) => (
    <>
      <div key={key} className="rounded-sm bg-gray-100 px-4 py-2 text-sm">
        {camelCaseToTitle(key)}
      </div>
      <div
        key={`${key}-value`}
        className="rounded-sm bg-gray-200 px-4 py-2 text-sm"
      >
        {String(value)}
      </div>
    </>
  ));

  return (
    <Paper className="flex h-full flex-row items-start gap-2 p-3 hover:cursor-pointer hover:outline-2 hover:outline-amber-200">
      <img
        className="max-h-75 w-full max-w-75 min-w-40"
        src={imgUrl}
        onError={onError}
      ></img>
      <div className="flex h-full flex-1 flex-col items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <div className="text-lg font-bold">{productName}</div>
          <div className="text-base font-semibold">{manufacturer}</div>
          <div className="text-sm font-semibold">
            {dimension} | {weight}
          </div>
        </div>
        <div className="grid w-full grid-cols-[auto_auto] gap-x-2 gap-y-2 font-semibold">
          {entries}
        </div>
      </div>
    </Paper>
  );
}

export function ProductsGrid() {
  const context = useOutletContext<LoginOutletContext>();

  if (!context.organizationUUID) {
    return <div>無法取得產品資料</div>;
  }

  const products = getProductsBySupplier(context.organizationUUID);

  return (
    <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(34rem,1fr))] gap-5">
      {products.map((product, index) => (
        <ProductCard
          key={`product-${product.name}-${index}`}
          imgUrl={product.url ?? ''}
          productName={product.name}
          manufacturer={product.supplierName}
          dimension={product.dimension}
          weight={product.weight}
          productId={product.productUUID}
          characteristics={product.characteristics}
        />
      ))}
    </div>
  );
}
