export type ProductSearchParams = Promise<{
  keyword?: string;
  category?: string;
  page?: string;
  'sort-order'?: 'asc' | 'desc';
  'sort-by'?: 'name' | 'supplierName' | 'category';
}>;
