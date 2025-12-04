'use client';

import { Product } from '@/storefront/types/product';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Link from 'next/link';
import { Fragment } from 'react/jsx-runtime';

const ShippingMethods = {
  Air: '空運',
  Sea: '海運',
  Road: '陸運',
};

interface ProductDetailProps {
  productDetail: Product;
  hideProductActions?: boolean;
  filter: string;
}

export function ProductDetail({
  productDetail,
  hideProductActions = false,
  filter,
}: ProductDetailProps) {
  const product = productDetail;
  const productId = product.productUUID;

  return (
    <>
      <div className="flex h-full w-full flex-col gap-5">
        <Paper className="flex flex-1 flex-col items-center">
          <img className="min-w-40" src={product.url} alt={product.name} />
        </Paper>
        {hideProductActions ? null : (
          <div className="flex w-full gap-2">
            <Link href="/storefront/quotation-list" className="w-full">
              <Button component="span" variant="outlined" className="w-full">
                檢視詢價記錄
              </Button>
            </Link>
            <Link
              href={`/storefront/products/${filter}/${productId}/quotation`}
              className="w-full"
            >
              <Button component="span" variant="contained" className="w-full">
                一鍵詢價
              </Button>
            </Link>
          </div>
        )}
      </div>
      <Paper className="grid w-full grid-cols-[auto_1fr] gap-4 p-5">
        <div className="rounded-md bg-slate-100 p-5 text-base">產品名稱</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.name}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">供應商名稱</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.supplierName}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">產品類別</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.category}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">重量</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.weight}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">容積</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.dimension}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">製造日期</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.manufacturingDate}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">運輸方式</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.shippingMethods
            .map(
              (item) => ShippingMethods[item as keyof typeof ShippingMethods],
            )
            .join(', ')}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">價格</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {`${product.priceRanges.join(' - ')} ${product.currency}`}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">製造日期</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.manufacturingDate}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">產品參數</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          <div className="grid w-full grid-cols-[auto_1fr] gap-4">
            {Object.entries(product.characteristics)
              .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
              .map(([key, value]) => {
                return (
                  <Fragment key={key}>
                    <div
                      key={`${key}-label`}
                      className="rounded-md bg-slate-50 px-4 py-3 font-medium"
                    >
                      {key}
                    </div>
                    <div
                      key={`${key}-value`}
                      className="rounded-md bg-slate-50 px-4 py-3"
                    >
                      {Array.isArray(value) ? value.join(',') : value}
                    </div>
                  </Fragment>
                );
              })}
          </div>
        </div>
      </Paper>
    </>
  );
}
