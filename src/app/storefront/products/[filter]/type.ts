import { SortByField, SortOrder } from '@/model/products';
import { Product } from '@/storefront/types/product';

export interface FilterInfoParams {
  products: Product[];
  pageSize: number;
  categories: string[];
  sortBy: SortByField;
  sortOrder: SortOrder;
  keyword: string;
  page: string;
  category: string;
  filter: string;
}
