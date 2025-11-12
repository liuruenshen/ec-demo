import { strapi, StrapiClient } from '@strapi/client';
import { operations } from './apiTypes';

type SingleCollectionOptions = Parameters<StrapiClient['single']>[1];

declare global {
  const STRAPI_URL: string;
}

function getStrapiClient() {
  const client = strapi({
    baseURL: STRAPI_URL ?? '',
  });

  return client;
}

type IsPopulateField<T, K extends keyof T> = T[K] extends
  | string
  | number
  | boolean
  | null
  ? never
  : K;

type _PopulateFields<T, R = Required<NonNullable<T>>> = {
  [K in keyof R as IsPopulateField<R, K>]: R[K] extends Array<infer U>
    ? U extends object
      ? _PopulateFields<U>
      : never
    : R[K] extends object
      ? _PopulateFields<R[K]>
      : never;
};

type IsNever<T> = [T] extends [never] ? true : false;

type IsPlainObject<T> = T extends object
  ? T extends Array<any>
    ? false
    : T extends (...args: any[]) => any
      ? false
      : true
  : false;

type IsEmptyObject<T> =
  IsPlainObject<T> extends true
    ? IsNever<
        {
          [P in keyof T]: true;
        }[keyof T]
      >
    : false;

type Path<K, Prefix extends string = ''> = Prefix extends ''
  ? K & string
  : `${Prefix}.${K & string}`;

type _ObjectToPath<T extends object, Prefix extends string = ''> =
  IsEmptyObject<T> extends true
    ? Prefix
    : {
        [K in keyof T]: NonNullable<T[K]> extends object
          ?
              | _ObjectToPath<Required<NonNullable<T[K]>>, Path<K, Prefix>>
              | (Prefix extends '' ? never : Prefix)
          : Path<K, Prefix>;
      }[keyof T];

export type GetBiznetHeaderResponse =
  operations['biznet-header/get/biznet_header']['responses']['200']['content']['application/json'];

type GetBiznetMenuResponse =
  operations['biznet-menu/get/biznet_menu']['responses']['200']['content']['application/json'];

export function getBaseUrl(url: string) {
  return new URL(url, STRAPI_URL).toString();
}

export async function getBiznetHeader(options?: SingleCollectionOptions) {
  const client = getStrapiClient();
  try {
    return (await client
      .single('biznet-header', options)
      .find()) as unknown as Promise<GetBiznetHeaderResponse>;
  } catch (e) {
    return {
      data: null,
      error: (e as Error).message || 'Unknown error',
    };
  }
}

export async function getBiznetMenu(options?: SingleCollectionOptions) {
  const client = getStrapiClient();
  try {
    return (await client
      .single('biznet-menu', options)
      .find()) as unknown as Promise<GetBiznetMenuResponse>;
  } catch (e) {
    return {
      data: null,
      error: (e as Error).message || 'Unknown error',
    };
  }
}
