'use client';

import { Product } from '@/storefront/types/product';
import { camelCaseToTitle } from '@/utils/camelCaseToTitle';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Fragment } from 'react/jsx-runtime';

interface ProductCardProps {
  imgUrl: string;
  productName: string;
  manufacturer: string;
  dimension: string;
  weight: string;
  productId: string;
  characteristics?: Record<string, unknown>;
}

const ITEMS_PER_PAGE = 5;

function ProductCard({
  imgUrl,
  productName,
  manufacturer,
  dimension,
  weight,
  characteristics,
  productId,
}: ProductCardProps) {
  const [characteristicsPage, setCharacteristicsPage] = useState(1);

  const characteristicsElements = useMemo(() => {
    return Object.entries(characteristics || {})
      .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
      .map(([key, value]) => (
        <Fragment key={key}>
          <div className="rounded-sm bg-gray-100 px-4 py-2 text-sm">
            {camelCaseToTitle(key)}
          </div>
          <div className="rounded-sm bg-gray-200 px-4 py-2 text-sm">
            {String(value)}
          </div>
        </Fragment>
      ));
  }, [characteristics]);

  const slicedCharacteristicsElements = useMemo(() => {
    if (characteristicsElements.length > ITEMS_PER_PAGE) {
      return characteristicsElements.slice(
        (characteristicsPage - 1) * ITEMS_PER_PAGE,
        characteristicsPage * ITEMS_PER_PAGE,
      );
    }

    return characteristicsElements;
  }, [characteristicsElements, characteristicsPage]);

  const totalPages = Math.ceil(characteristicsElements.length / ITEMS_PER_PAGE);

  const pagination = useMemo(() => {
    return characteristicsElements.length > ITEMS_PER_PAGE ? (
      <div
        className="page-controls flex cursor-default justify-center gap-2 rounded-full bg-gray-50 p-0.5"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        {totalPages > 2 ? (
          <IconButton
            color="primary"
            disabled={characteristicsPage === 1}
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              setCharacteristicsPage(1);
            }}
          >
            <KeyboardDoubleArrowLeftIcon />
          </IconButton>
        ) : null}
        <IconButton
          color="primary"
          disabled={characteristicsPage === 1}
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            setCharacteristicsPage(Math.max(characteristicsPage - 1, 1));
          }}
        >
          <ArrowBackIcon />
        </IconButton>
        <IconButton
          disabled={characteristicsPage >= totalPages}
          color="primary"
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            setCharacteristicsPage(
              Math.min(characteristicsPage + 1, totalPages),
            );
          }}
        >
          <ArrowForwardIcon />
        </IconButton>
        {totalPages > 2 ? (
          <IconButton
            color="primary"
            disabled={characteristicsPage === totalPages}
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              setCharacteristicsPage(totalPages);
            }}
          >
            <KeyboardDoubleArrowRightIcon />
          </IconButton>
        ) : null}
      </div>
    ) : null;
  }, [characteristicsElements.length, characteristicsPage, totalPages]);

  return (
    <Link
      className="group"
      href={`/erp/product-management/editing/${productId}`}
    >
      <Paper className="flex h-full flex-row items-start gap-2 p-3 group-has-[.page-controls:hover]:outline-0 hover:cursor-pointer hover:outline-2 hover:outline-amber-200">
        <div className="flex flex-col items-center">
          <img className="max-h-75 w-full max-w-75 min-w-40" src={imgUrl}></img>
          {pagination}
        </div>
        <div className="flex h-full flex-1 flex-col items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <div className="text-lg font-bold">{productName}</div>
            <div className="text-base font-semibold">{manufacturer}</div>
            <div className="text-sm font-semibold">
              {dimension} | {weight}
            </div>
          </div>
          <div className="grid w-full grid-cols-[auto_auto] gap-x-2 gap-y-2 font-semibold">
            {slicedCharacteristicsElements}
          </div>
        </div>
      </Paper>
    </Link>
  );
}

interface ProductsGridProps {
  products: Product[];
  organizationUUID: string;
}

export function ProductsGrid({
  products,
  organizationUUID,
}: ProductsGridProps) {
  if (!organizationUUID) {
    return <div>無法取得產品資料</div>;
  }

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
