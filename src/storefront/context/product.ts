import { createContext, Dispatch, SetStateAction, useContext } from 'react';

export interface ProductContextType {
  keyword: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  setSortBy: Dispatch<SetStateAction<string>>;
  setSortOrder: Dispatch<SetStateAction<'asc' | 'desc'>>;
  setKeyword: Dispatch<SetStateAction<string>>;
}

export const productContext = createContext<ProductContextType | null>(null);

export const useProductContext = () => {
  const context = useContext(productContext);
  if (!context) {
    throw new Error('useProductContext must be used within a ProductProvider');
  }
  return context;
};
