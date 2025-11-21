import { Product } from '@/storefront/types/product';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const CHUNK_SIZE = 20;

const PRODUCTS_PATH = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../',
  'data',
  'products.json',
);
const readFileAsync = promisify(fs.readFile);

async function loadProducts() {
  const productsData = await readFileAsync(PRODUCTS_PATH, 'utf8');
  return JSON.parse(productsData) as Product[];
}

export function getProduct(productId: string): Product | undefined {
  const product = Products.find((item) => item.productUUID === productId);
  return product;
}

export function getProductsBySupplier(supplierId: string) {
  return Products.filter((item) => item.supplierUUID === supplierId);
}

export function getProductsMap() {
  return Object.fromEntries(Products.map((item) => [item.productUUID, item]));
}

export function filterProducts(keyword: string, category: string) {
  return Products.filter(
    (item) =>
      !!item.url &&
      (!category || item.category === category) &&
      (!keyword || item.name.toLocaleLowerCase().includes(keyword)),
  );
}

export function sortProducts(
  products: Product[],
  sortBy?: 'name' | 'supplierName' | 'category',
  sortOrder?: 'asc' | 'desc',
) {
  let sorted = products;

  if (sortBy) {
    sorted = [...products].sort((a, b) => {
      const aValue = a[sortBy] || '';
      const bValue = b[sortBy] || '';

      if (aValue < bValue) return -1;
      if (aValue > bValue) return 1;
      return 0;
    });
  }

  if (sortOrder === 'desc') {
    sorted.reverse();
  }

  return sorted;
}

interface GetProductChunksParams {
  keyword: string;
  category: string;
  chunkNumber: number;
  sortBy?: 'name' | 'supplierName' | 'category';
  sortOrder?: 'asc' | 'desc';
}

export function getProductChunks({
  keyword,
  category,
  chunkNumber,
  sortBy,
  sortOrder,
}: GetProductChunksParams): { products: Product[]; pageSize: number } {
  const filteredProducts = sortProducts(
    filterProducts(keyword, category),
    sortBy,
    sortOrder,
  );
  return {
    products: filteredProducts.slice(
      chunkNumber * CHUNK_SIZE,
      (chunkNumber + 1) * CHUNK_SIZE,
    ),
    pageSize: Math.ceil(filteredProducts.length / CHUNK_SIZE),
  };
}

export function getCategories() {
  return new Set(Products.map((item) => item.category));
}

const Products: Product[] = await loadProducts();
