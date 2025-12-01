'use client';

import Button from '@mui/material/Button';
import Link from 'next/link';

export default function HeaderProductManagement() {
  return (
    <div className="flex gap-4 tracking-wide">
      <Link href="/erp/product-management/new">
        <Button
          component="span"
          variant="outlined"
          className="!font-light !text-sky-200"
        >
          新建商品
        </Button>
      </Link>
    </div>
  );
}
