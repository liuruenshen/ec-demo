import { debounce } from '@/utils/debounce';
import { useMemo, useRef } from 'react';

type GenericFunction<Ag extends unknown[]> = (...args: Ag) => void;

interface UseDebounceProps<
  Ag extends unknown[],
  Fn extends GenericFunction<Ag>,
> {
  fn: Fn;
  delay: number;
}

export function useDebounce<
  Ag extends unknown[],
  Fn extends GenericFunction<Ag> = GenericFunction<Ag>,
>({ fn, delay }: UseDebounceProps<Ag, Fn>) {
  const fnRef = useRef({ fn, delay });
  // eslint-disable-next-line
  fnRef.current.fn = fn;
  // eslint-disable-next-line
  fnRef.current.delay = delay;

  const debounced = useMemo(
    () =>
      // eslint-disable-next-line
      debounce((...args: Ag) => fnRef.current.fn(...args), fnRef.current.delay),
    [],
  );

  return debounced;
}
