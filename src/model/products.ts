import { Product } from '@/storefront/types/product';
import { getExtension } from '@/utils/getExtension';
import crypto from 'node:crypto';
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
const writeFileAsync = promisify(fs.writeFile);

const IMAGES_PATH = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../',
  'public',
  'data',
);

const IMAGES_PUBLIC_PATH = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../',
  'public',
);

const Products: Product[] = await loadProducts();

export function resolveImgPublicPath(imgPath: string) {
  return imgPath.replace(IMAGES_PUBLIC_PATH, '');
}

async function loadProducts() {
  const productsData = await readFileAsync(PRODUCTS_PATH, 'utf8');
  return JSON.parse(productsData) as Product[];
}

export function getProduct(productId: string): Product | undefined {
  const product = Products.find((item) => item.productUUID === productId);
  return product;
}

export async function upsertProduct(updatedProduct: Product) {
  const index = Products.findIndex(
    (item) => item.productUUID === updatedProduct.productUUID,
  );

  let newProduct = false;
  if (index !== -1) {
    Products[index] = updatedProduct;
    await writeFileAsync(
      PRODUCTS_PATH,
      JSON.stringify(Products, null, 2),
      'utf8',
    );
  } else {
    Products.push(updatedProduct);
    await writeFileAsync(
      PRODUCTS_PATH,
      JSON.stringify(Products, null, 2),
      'utf8',
    );
    newProduct = true;
  }

  void loadProducts();

  return { newProduct };
}

export function storeImages(images: File[]) {
  const imagePaths = images.map(async (image) => {
    const imagePath = path.resolve(
      IMAGES_PATH,
      `img-${crypto.randomUUID()}.${getExtension(image.name)}`,
    );
    const buffer = await image.arrayBuffer();
    fs.writeFileSync(imagePath, Buffer.from(buffer));
    return imagePath;
  });

  return Promise.all(imagePaths);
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
  console.log(
    '🚀 ~ getCategories ~ new Set(Products.map((item) => item.category)):',
    new Set(Products.map((item) => item.category)),
  );
  return new Set(Products.map((item) => item.category));
}
