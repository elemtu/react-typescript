
import { fetchProducts } from "../services/api"
import type { Products, UseProductsResult, Details } from '../model/product';
import { useEffect, useState } from "react";

export const useProductResults = (): UseProductsResult => {
  const [products, setProducts] = useState<Products[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch {
        setError('Failed to fetch products');
      } finally {
        setIsLoading(false);
      }
    };

    getProducts();
  }, []);
  const filteredObj = Object.fromEntries(
    Object.entries(products).filter((key) => String(key).includes('products'))
  );
  const details = (filteredObj.products ?? []) as unknown as Details[];
  return ({ details, isLoading, error } as unknown) as UseProductsResult;
};

export const useProducts = (category?: string): UseProductsResult => {
  const [details, setDetails] = useState<Details[]>([]);
  const [uniqueCategories, setUniqueCategories] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const data = await fetchProducts();
        const apiResult = Array.isArray(data) ? data[0] : data; // support either shape

        const filtered = category
          ? apiResult.products.filter((p) => p.category === category)
          : apiResult.products;

        const categories = [...new Set(filtered.map((p) => p.category))];
        

        setDetails(filtered);
        setUniqueCategories(categories);
        setTotal(apiResult.total);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch products');
      } finally {
        setIsLoading(false);
      }
    };

    getProducts();
    
  }, [category]);

  const findById = (id?: string | number) => details.find(d => String(d.id) === String(id));
  const findByTitle = (title: string): Details | undefined => {
    return details.find((p) => p.title === decodeURIComponent(title));
  };
  const filterByCategory = (category?: string | null) =>
    category ? details.filter(d => d.category === category) : details;

  return { details, isLoading, error, total, uniqueCategories, findById, findByTitle, filterByCategory };
};