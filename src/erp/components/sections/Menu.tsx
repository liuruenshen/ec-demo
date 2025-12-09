'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function Menu() {
  const router = useRouter();
  const path = usePathname();
  const secondSegment = path?.split('/')[2] || '';

  useEffect(() => {
    if (!secondSegment) {
      void router.replace('/erp/product-management');
    }
  }, [router, secondSegment]);

  return (
    <section
      className="group flex w-full flex-col items-center gap-6 p-4 pt-8"
      data-second-segment={secondSegment}
    >
      <h2 className="relative pb-4 text-xl tracking-wider">
        <span>管理介面</span>
      </h2>
      <Link
        href="/erp/quotation-list"
        className="cursor-pointer rounded-lg border border-gray-400 px-8 py-2 text-xl tracking-widest group-[[data-second-segment='quotation-list']]:border-0 group-[[data-second-segment='quotation-list']]:bg-cornflower-blue hover:bg-gray-200 hover:text-black"
      >
        報價請求單
      </Link>
      <Link
        href="/erp/product-management"
        className="cursor-pointer rounded-lg border border-gray-400 px-8 py-2 text-xl tracking-widest group-[[data-second-segment='product-management']]:border-0 group-[[data-second-segment='product-management']]:bg-cornflower-blue hover:bg-gray-200 hover:text-black"
      >
        產品管理
      </Link>
      <Link
        href="/erp/message-management"
        className="cursor-pointer rounded-lg border border-gray-400 px-8 py-2 text-xl tracking-widest group-[[data-second-segment='message-management']]:border-0 group-[[data-second-segment='message-management']]:bg-cornflower-blue hover:bg-gray-200 hover:text-black"
      >
        訊息管理
      </Link>
    </section>
  );
}
