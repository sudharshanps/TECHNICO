import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  fetchCategories,
  fetchHomepageContent,
  fetchProducts,
} from '../services/dataService';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { INITIAL_PRODUCTS } from '../data/products';
import { DEFAULT_HOMEPAGE_CONTENT } from '../config/site';
import { HomepageContent, Product, ProductCategory } from '../types';

interface StoreContextValue {
  products: Product[];
  categories: ProductCategory[];
  homepage: HomepageContent;
  loading: boolean;
  refreshData: () => Promise<void>;
}

const StoreContext = createContext<StoreContextValue>({
  products: INITIAL_PRODUCTS,
  categories: PRODUCT_CATEGORIES,
  homepage: DEFAULT_HOMEPAGE_CONTENT,
  loading: false,
  refreshData: async () => {},
});

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<ProductCategory[]>(PRODUCT_CATEGORIES);
  const [homepage, setHomepage] = useState<HomepageContent>(DEFAULT_HOMEPAGE_CONTENT);
  const [loading, setLoading] = useState(true);

  const refreshData = useCallback(async () => {
    setLoading(true);
    try {
      const [prods, cats, home] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
        fetchHomepageContent(),
      ]);
      setProducts(prods);
      setCategories(cats);
      setHomepage(home);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  return (
    <StoreContext.Provider value={{ products, categories, homepage, loading, refreshData }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
