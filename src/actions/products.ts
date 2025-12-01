'use server';

import {
  getAuthenticationInfo,
  getLoginTokenFromCookie,
} from '@/model/authentication';
import {
  getProduct,
  resolveImgPublicPath,
  storeImages,
  upsertProduct,
} from '@/model/products';
import {
  ProductCharacteristic,
  ShippingMethod,
} from '@/storefront/types/product';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function updateProductAction(
  _previousState: unknown,
  formData: FormData,
) {
  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authInfo = await getAuthenticationInfo(loginToken);

  if (!authInfo) {
    redirect('/storefront/login');
  }

  const productUUID = (formData.get('productUUID') ?? '') as string;

  const existingProduct = getProduct(productUUID);

  const name = formData.get('name') as string | null;
  const weight = formData.get('weight') as string | null;
  const dimension = formData.get('dimension') as string | null;
  const supplierName = formData.get('supplierName') as string | null;
  const manufacturingDate = formData.get('manufacturingDate') as string | null;
  const shippingMethods = JSON.parse(
    (formData.get('shippingMethods') as string) ?? '[]',
  ) as ShippingMethod[];
  const category = formData.get('category') as string | null;
  const characteristics = JSON.parse(
    (formData.get('characteristics') as string) ?? '{}',
  ) as ProductCharacteristic;
  const priceRanges = JSON.parse(
    (formData.get('priceRanges') as string) ?? '[]',
  ) as [number, number];
  const currency = formData.get('currency') as string | null;
  const supplierUUID = formData.get('supplierUUID') as string | null;

  const images = Array.from(formData.getAll('images') as File[]);
  const imagePaths = await storeImages(images);
  const publicImagePaths = (existingProduct?.images ?? []).concat(
    imagePaths.map((item) => resolveImgPublicPath(item)),
  );

  const { newProduct } = await upsertProduct({
    productUUID,
    name: name ?? existingProduct?.name ?? '',
    weight: weight ?? existingProduct?.weight ?? '',
    dimension: dimension ?? existingProduct?.dimension ?? '',
    supplierName: supplierName ?? existingProduct?.supplierName ?? '',
    manufacturingDate:
      manufacturingDate ?? existingProduct?.manufacturingDate ?? '',
    shippingMethods: shippingMethods ?? existingProduct?.shippingMethods ?? [],
    category: category ?? existingProduct?.category ?? '',
    characteristics: characteristics ?? existingProduct?.characteristics ?? {},
    priceRanges: priceRanges ?? existingProduct?.priceRanges ?? [],
    currency: currency ?? existingProduct?.currency ?? '',
    supplierUUID: supplierUUID ?? existingProduct?.supplierUUID ?? '',
    images: publicImagePaths,
    url: publicImagePaths[0] ?? existingProduct?.url ?? '',
  });

  revalidatePath('/erp/product-management');
  revalidatePath('/storefront/products');

  if (newProduct) {
    redirect(`/erp/product-management/editing/${productUUID}`);
  }
}
