import { useEffect, useState } from "react";
import type { IProduct } from "@/types/product";
import { getProducts } from "@/services/products";

export function useProducts() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    getProducts()
      .then((data) => {
        if (isMounted) {
          setProducts(data);
        }
      })
      .catch(() => {
        if (isMounted) {
          setProducts([]);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const sortedProducts = [...products].sort((a, b) => a.brand.localeCompare(b.brand));

  return { products: sortedProducts, loading };
}
