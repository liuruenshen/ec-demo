import Products from '@/data/products.json';
import { useProductContext } from '@/storefront/context/product';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import { Link } from 'react-router';

interface ProductMenuProps {
  category?: string;
}

export function ProductMenu({ category: selectedCategory }: ProductMenuProps) {
  const categories = new Set(Products.map((item) => item.category));
  const { setSortBy, setSortOrder } = useProductContext();

  return (
    <Paper
      elevation={0}
      className="sticky top-34 flex w-full flex-col items-center justify-center gap-1 rounded-md border border-gray-300 p-2"
    >
      <h2 className="w-full pt-5 text-center text-base">產品類別</h2>
      <ul className="w-full border-b border-amber-300 px-4 pt-3 pb-5 text-center font-semibold">
        {[...categories].map((category) => (
          <li
            className={`rounded-md bg-gray-100 py-3 hover:bg-amber-100 ${
              category === selectedCategory ? 'bg-orange-200' : ''
            }`}
            key={`category-${category}`}
          >
            <Link to={`/storefront/products/${category}`}>{category}</Link>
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
            onChange={(e) => setSortBy(e.target.value as string)}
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
            onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
          >
            <MenuItem value="asc">升冪</MenuItem>
            <MenuItem value="desc">降冪</MenuItem>
          </Select>
        </FormControl>
      </div>
      <div className="py-5">
        <Link
          className="rounded-md px-5 py-3 tracking-wider text-blue-600 hover:bg-neutral-100"
          to="/storefront/quotation-list"
        >
          檢視詢價記錄
        </Link>
      </div>
    </Paper>
  );
}
