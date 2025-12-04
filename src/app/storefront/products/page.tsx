import { encodeSearchParams } from '@/utils/searchParam';
import { redirect } from 'next/navigation';

export default function PageProducts() {
  const filter = encodeSearchParams(new URLSearchParams({ sortOrder: 'asc' }));

  redirect(`/storefront/products/${filter}`);
}
