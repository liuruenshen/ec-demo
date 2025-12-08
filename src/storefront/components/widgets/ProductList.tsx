'use client';

import { FilterInfoParams } from '@/app/storefront/products/[filter]/type';
import { useClientRouting } from '@/hooks/useClientRouting';
import { decodeSearchParams, encodeSearchParams } from '@/utils/searchParam';
import MenuIcon from '@mui/icons-material/Menu';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import Pagination from '@mui/material/Pagination';
import { useState } from 'react';
import { ProductMenu } from '../ui/ProductMenu';
import { ProductsGrid } from './ProductGrid';

export function ProductList({
  products,
  pageSize,
  page,
  categories,
  sortBy,
  sortOrder,
  keyword,
  category,
}: FilterInfoParams) {
  const { routingFunction, routeInfo } = useClientRouting();
  const activeProductId = routeInfo.productId as string | undefined;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  return (
    <div className="relative h-full w-full">
      <div className="absolute top-0 right-0 left-0 px-2">
        <IconButton
          size="small"
          onClick={(e) => {
            setAnchorEl(e.currentTarget);
          }}
          id="show-product-filter-menu"
          aria-controls={open ? 'product-filter-menu' : undefined}
          aria-haspopup="true"
          aria-expanded={open ? 'true' : undefined}
        >
          <MenuIcon />
        </IconButton>
      </div>
      <div className="absolute top-10 right-0 bottom-10 left-0 overflow-scroll px-2 py-1 [scrollbar-color:#969696_transparent] [scrollbar-width:thin]">
        <ProductsGrid
          products={products}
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
      <Menu
        id="product-filter-menu"
        anchorEl={anchorEl}
        open={open}
        className="w-100"
        onClose={() => setAnchorEl(null)}
        slotProps={{
          list: {
            'aria-labelledby': 'show-product-filter-menu',
          },
        }}
        classes={{
          list: 'w-full',
          paper: 'w-full p-4',
        }}
      >
        <ProductMenu
          categories={categories}
          filter={{
            sortBy,
            sortOrder,
            keyword,
            page,
            category,
          }}
        />
      </Menu>
    </div>
  );
}
