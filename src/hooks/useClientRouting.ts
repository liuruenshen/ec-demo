import { usePathname, useRouter } from 'next/navigation';
import { useMemo } from 'react';

interface RoutingFunctionMatcher<T extends Record<string, string>> {
  pattern: RegExp;
  routingFactory(match: RegExpMatchArray): (param: T) => void;
  routeInfo(match: RegExpMatchArray): T;
}

type RoutingFunction = (param: Record<string, string>) => void;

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
        pattern: /^\/storefront\/products\/([^/]+)(\/([^/]+))?$/,
        routingFactory(match: RegExpMatchArray) {
          return (param) => {
            const filter = param.filter ?? match[1];
            const productId = param.productId ?? match[3];
            if (filter && productId) {
              router.push(`/storefront/products/${filter}/${productId}`);
            } else if (filter) {
              router.push(`/storefront/products/${filter}`);
            } else {
              router.push(`/storefront/products`);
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
