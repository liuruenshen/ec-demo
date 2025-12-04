import {
  getCategories,
  getProductChunks,
  SORT_BY_FIELDS,
  SORT_ORDERS,
  SortByField,
  SortOrder,
} from '@/model/products';
import { decodeSearchParams } from '@/utils/searchParam';

export async function getFilterInfo(params: Promise<{ filter: string }>) {
  const { filter } = await params;
  const decodedParams = decodeSearchParams(filter);

  const categories = getCategories();
  const keyword = decodedParams.get('keyword') || '';
  const page = decodedParams.get('page') || '1';
  const category = decodedParams.get('category') || '';
  let sortBy = decodedParams.get('sortBy') || 'name';
  let sortOrder = decodedParams.get('sortOrder') || 'asc';

  if (!SORT_BY_FIELDS.includes(sortBy as SortByField)) {
    sortBy = 'name';
  }

  if (!SORT_ORDERS.includes(sortOrder as SortOrder)) {
    sortOrder = 'asc';
  }

  const { products, pageSize } = getProductChunks({
    keyword: keyword ? keyword.toLocaleLowerCase() : '',
    category: category,
    chunkNumber: page ? Number(page) - 1 : 0,
    sortBy: sortBy as SortByField,
    sortOrder: sortOrder as SortOrder,
  });

  return {
    products,
    pageSize,
    categories,
    sortBy: sortBy as SortByField,
    sortOrder: sortOrder as SortOrder,
    keyword,
    page,
    category,
    filter,
  };
}
