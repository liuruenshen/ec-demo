import Products from '@/data/products.json';
import { useProductContext } from '@/storefront/context/product';
import Paper from '@mui/material/Paper';
import { useMemo } from 'react';

interface ProductCardProps {
  imgUrl: string;
  productName: string;
  manufacturer: string;
  dimension: string;
  weight: string;
}

function ProductCard({
  imgUrl,
  productName,
  manufacturer,
  dimension,
  weight,
}: ProductCardProps) {
  return (
    <Paper className="flex flex-col items-start gap-2 p-1">
      <img className="h-75 w-75" width={300} height={300} src={imgUrl}></img>
      <div className="flex flex-col items-start gap-2 p-3">
        <div className="text-lg font-bold">{productName}</div>
        <div className="text-base font-semibold">{manufacturer}</div>
        <div className="text-sm">
          {dimension} | {weight}
        </div>
      </div>
    </Paper>
  );
}

interface ProductsGridProps {
  category?: string;
}

export function ProductsGrid({ category }: ProductsGridProps) {
  const { keyword, sortBy, sortOrder } = useProductContext();

  const filteredProducts = useMemo(() => {
    return Products.filter(
      (item) =>
        !!item.url &&
        (!category || item.category === category) &&
        (!keyword || item.name.toLocaleLowerCase().includes(keyword)),
    );
  }, [category, keyword]);

  const sortedProducts = useMemo(() => {
    if (sortBy === 'none') {
      return filteredProducts;
    }

    return [...filteredProducts].sort((a, b) => {
      if (
        sortBy === 'name' ||
        sortBy === 'category' ||
        sortBy === 'supplierName'
      ) {
        if (sortOrder === 'asc') {
          return a[sortBy].localeCompare(b[sortBy]);
        } else {
          return b[sortBy].localeCompare(a[sortBy]);
        }
      }
      return 0;
    });
  }, [filteredProducts, sortBy, sortOrder]);

  return (
    <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4">
      {sortedProducts.map((product, index) => (
        <ProductCard
          key={`product-${product.name}-${index}`}
          imgUrl={product.url ?? ''}
          productName={product.name}
          manufacturer={product.supplierName}
          dimension={product.dimension}
          weight={product.weight}
        />
      ))}
    </div>
  );
}
