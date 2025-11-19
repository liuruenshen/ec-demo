import Products from '@/data/products.json';

export function getProduct(productId: string) {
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

export function getCategories() {
  return new Set(Products.map((item) => item.category));
}
