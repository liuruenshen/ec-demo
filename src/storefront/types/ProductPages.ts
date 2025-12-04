import { SortByField, SortOrder } from '@/model/products';
import { Product } from './product';

export interface ProductPage {
  categories: string[];
  sortBy: SortByField;
  sortOrder: SortOrder;
  keyword: string;
  page: string;
  category: string;
  products: Product[];
  pageSize: number;
}
