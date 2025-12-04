'use client';

import { Product } from '@/storefront/types/product';
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Link from 'next/link';
import { useState } from 'react';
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
  const images = product.images || [product.url];
  const imageLength = images.length;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  return (
    <>
      <div
        className="flex h-full w-full flex-col gap-5"
        style={
          {
            '--gallery-width': `${imageLength > 0 ? imageLength * 100 : 100}%`,
            '--gallery-items': imageLength,
            '--gallery-current-offset': `-${currentImageIndex * 100}%`,
          } as React.CSSProperties
        }
      >
        <Paper className="flex w-full flex-1 flex-col items-start overflow-hidden p-2">
          <div className="relative left-[var(--gallery-current-offset)] grid w-[var(--gallery-width)] grid-cols-[repeat(var(--gallery-items),minmax(0,1fr))] grid-rows-1 transition-all duration-300 ease-in-out">
            {images.map((imageUrl, index) => {
              return (
                <img
                  key={`${imageUrl}-${index}`}
                  className="min-w-40"
                  src={imageUrl}
                  alt={product.name}
                />
              );
            })}
          </div>
          <div
            className={`${imageLength > 1 ? 'flex' : 'hidden'} w-full justify-center gap-10 py-5`}
          >
            <div className="flex gap-2 rounded-full bg-slate-100 p-0.5">
              <IconButton
                disabled={currentImageIndex === 0}
                color="primary"
                size="large"
                onClick={() => {
                  setCurrentImageIndex(Math.max(0, currentImageIndex - 1));
                }}
              >
                <KeyboardDoubleArrowLeftIcon />
              </IconButton>
              <IconButton
                disabled={currentImageIndex === images.length - 1}
                size="large"
                color="primary"
                onClick={() => {
                  setCurrentImageIndex(
                    Math.min(currentImageIndex + 1, images.length - 1),
                  );
                }}
              >
                <KeyboardDoubleArrowRightIcon />
              </IconButton>
            </div>
          </div>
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
      <div className="grid w-full grid-rows-[min-content_1fr]">
        <Paper className="grid w-full grid-cols-[auto_1fr] grid-rows-[repeat(10,min-content)] gap-4 p-5">
          <div className="rounded-md bg-slate-100 p-5 text-base">產品名稱</div>
          <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
            {product.name}
          </div>
          <div className="rounded-md bg-slate-100 p-5 text-base">
            供應商名稱
          </div>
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
        <div></div>
      </div>
    </>
  );
}
