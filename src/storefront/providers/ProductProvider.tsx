'use client';

import { useEffect, useState } from 'react';
import { productContext, ProductContextType } from '../context/product';

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [sortBy, setSortBy] = useState<string>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [keyword, setKeyword] = useState<string>('');

  const [context, setContext] = useState<ProductContextType>({
    keyword,
    sortBy,
    sortOrder,
    setSortBy,
    setSortOrder,
    setKeyword,
  });

  useEffect(() => {
    // eslint-disable-next-line
    setContext({
      keyword,
      sortBy,
      sortOrder,
      setSortBy,
      setSortOrder,
      setKeyword,
    });
  }, [keyword, sortBy, sortOrder]);

  return (
    <productContext.Provider value={context}>
      {children}
    </productContext.Provider>
  );
}
