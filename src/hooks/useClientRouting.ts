import { usePathname, useRouter } from 'next/navigation';
import { useMemo } from 'react';

interface RoutingFunctionMatcher<T extends Record<string, string>> {
  pattern: RegExp;
  getLink(param: T): string;
  routingFactory(match: RegExpMatchArray): (param: T) => void;
  routeInfo(match: RegExpMatchArray): T;
}

type RoutingFunction = (
  param: Record<string, string>,
  getLink?: boolean,
) => void | string;

type ClientRouting = {
  routingFunction: RoutingFunction;
  routeInfo: Record<string, string>;
};

export function useClientRouting(): ClientRouting {
  const path = usePathname() ?? '';
  const router = useRouter();

  const routingFunctions = useMemo(() => {
    return [
      {
        pattern: /^\/storefront\/products\/([^/]+)(\/([^/]+))?/,
        routingFactory(match: RegExpMatchArray) {
          return (param, getLink = false): string | void => {
            const filter = param.filter ?? match[1];
            const productId = param.productId ?? match[3];
            if (filter && productId) {
              const link = `/storefront/products/${filter}/${productId}`;
              if (getLink) {
                return link;
              }

              router.push(link);
            } else if (filter) {
              const link = `/storefront/products/${filter}`;
              if (getLink) {
                return link;
              }

              router.push(link);
            } else {
              const link = '/storefront/products';
              if (getLink) {
                return link;
              }

              router.push(link);
            }
          };
        },
        routeInfo(match: RegExpMatchArray) {
          return {
            filter: match[1],
            productId: match[3],
          };
        },
      } as RoutingFunctionMatcher<{ filter?: string; productId?: string }>,
      {
        pattern: /^\/erp\/message-management(\/([^/]+))?/,
        routingFactory(match: RegExpMatchArray) {
          return (param, getLink = false): string | void => {
            const filter = param.filter ?? match[2];
            if (filter) {
              const link = `/erp/message-management/${filter}`;
              if (getLink) {
                return link;
              }

              router.push(link);
            }
          };
        },
        routeInfo(match: RegExpMatchArray) {
          return {
            filter: match[2] || '',
          };
        },
      } as RoutingFunctionMatcher<{ filter?: string }>,
    ];
  }, [router]);

  const result = routingFunctions.find(({ pattern }) => {
    return pattern.test(path);
  });

  if (result) {
    const match = path.match(result.pattern);
    return {
      routingFunction: result.routingFactory(match!) as RoutingFunction,
      routeInfo: result.routeInfo(match!),
    };
  }

  return {
    routingFunction: (({ path }: { path: string }) => {
      router.push(path);
    }) as RoutingFunction,
    routeInfo: {},
  };
}
