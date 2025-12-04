import { sleep } from '@/utils/sleep';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

export function useRedirectToUrl() {
  const router = useRouter();

  const cb = useCallback(
    async (url: string[]) => {
      const urls = url.length > 0 ? url : ['/storefront/home'];
      let index = 0;
      for (const url of urls) {
        if (index === 0) {
          router.replace(url);
        } else {
          router.push(url);
        }

        index++;
        await sleep(100);
      }
    },
    [router],
  );

  return { redirectToUrl: cb };
}
