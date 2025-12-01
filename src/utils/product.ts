import {
  ProductCharacteristicValue,
  ShippingMethod,
} from '@/storefront/types/product';

export function getProductCharacteristicValueType(item: unknown) {
  const value = Array.isArray(item) ? item : [item];
  return typeof value[0] === 'number' ? 'number' : 'string';
}

export function normalizeShippingMethods(
  item: ShippingMethod | ShippingMethod[],
): string[] {
  if (Array.isArray(item)) {
    return item.map((i) => String(i));
  }
  return [String(item)];
}

export function normalizeProductCharacteristicValue(
  anchor: ProductCharacteristicValue,
  item: unknown,
): ProductCharacteristicValue {
  const type = getProductCharacteristicValueType(anchor);
  if (Array.isArray(item)) {
    if (type === 'number') {
      return item.map((i) => (isNaN(Number(i)) ? 0 : Number(i)));
    } else {
      return item.map((i) => String(i));
    }
  }
  if (type === 'number') {
    return isNaN(Number(item)) ? 0 : Number(item);
  } else {
    return String(item);
  }
}

export function createProductCharacteristicValue(
  shape: 'single' | 'multiple',
  type: 'string' | 'number',
): ProductCharacteristicValue {
  if (shape === 'multiple') {
    return type === 'number' ? ([0] as number[]) : ([''] as string[]);
  } else {
    return type === 'number' ? 0 : '';
  }
}
