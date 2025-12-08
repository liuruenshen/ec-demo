'use client';

import { useClientRouting } from '@/hooks/useClientRouting';
import { SortByField, SortOrder } from '@/model/products';
import { encodeSearchParams } from '@/utils/searchParam';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

interface ProductMenuProps {
  categories: string[];
  filter: {
    sortBy: SortByField;
    sortOrder: SortOrder;
    keyword: string;
    page: string;
    category: string;
  };
}

export function ProductMenu({ categories, filter }: ProductMenuProps) {
  const [sortBy, setSortBy] = useState<SortByField>(filter.sortBy);
  const [sortOrder, setSortOrder] = useState<SortOrder>(filter.sortOrder);
  const searchRef = useRef(() => {});
  const selectedCategory = filter.category;
  const { routingFunction } = useClientRouting();

  function search() {
    const params = new URLSearchParams(filter);
    params.set('sortBy', sortBy);
    params.set('sortOrder', sortOrder);

    routingFunction({ filter: encodeSearchParams(params) });
  }
  // eslint-disable-next-line
  searchRef.current = search;

  function getCategoryLink(category: string) {
    const params = new URLSearchParams(filter);
    if (
      (selectedCategory && category !== selectedCategory) ||
      !selectedCategory
    ) {
      params.set('category', category);
      params.set('page', '1');
    }

    const link = routingFunction({ filter: encodeSearchParams(params) }, true);
    return link ?? '';
  }

  useEffect(() => {
    searchRef.current();
  }, [sortBy, sortOrder]);

  return (
    <Paper
      elevation={0}
      className="sticky top-34 flex w-full flex-col items-center justify-center gap-1 rounded-md border border-gray-300 p-2"
    >
      <h2 className="w-full pt-5 text-center text-base">產品類別</h2>
      <ul className="flex w-full flex-col gap-4 border-b border-amber-300 px-4 pt-3 pb-5 text-center font-semibold">
        {[...categories].map((category) => (
          <li key={`category-${category}`} className="flex w-full">
            <Link
              className={`w-full rounded-md bg-gray-100 py-3 hover:bg-amber-100 ${
                category === selectedCategory ? 'bg-orange-200' : ''
              }`}
              href={getCategoryLink(category)}
            >
              {category}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex w-full items-center justify-items-center gap-3 border-b border-amber-300 px-2 py-5">
        <FormControl className="w-1/2">
          <InputLabel id="product-sort-by-label" className="bg-white px-3">
            選擇排序欄位
          </InputLabel>
          <Select
            labelId="product-sort-by-label"
            className="text-black"
            onChange={(e) => setSortBy(e.target.value)}
            value={sortBy}
          >
            <MenuItem value="none">無</MenuItem>
            <MenuItem value="name">產品名稱</MenuItem>
            <MenuItem value="supplierName">供應商名稱</MenuItem>
            <MenuItem value="category">產品類別</MenuItem>
          </Select>
        </FormControl>
        <FormControl className="w-1/2">
          <InputLabel id="product-sort-order-label" className="bg-white px-3">
            選擇排序方式
          </InputLabel>
          <Select
            labelId="product-sort-order-label"
            className="text-black"
            onChange={(e) => setSortOrder(e.target.value)}
            value={sortOrder}
          >
            <MenuItem value="asc">升冪</MenuItem>
            <MenuItem value="desc">降冪</MenuItem>
          </Select>
        </FormControl>
      </div>
      <div className="py-5">
        <Link
          className="rounded-md px-5 py-3 tracking-wider text-blue-600 hover:bg-neutral-100"
          href="/storefront/quotation-list"
        >
          檢視詢價記錄
        </Link>
      </div>
    </Paper>
  );
}
