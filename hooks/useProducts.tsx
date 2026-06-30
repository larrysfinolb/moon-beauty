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

  const categoryOrder: Record<string, number> = {
    rostro: 0,
    'ojos/cejas': 1,
    labios: 2,
    skincare: 3,
    artículos: 4,
  };

  const sortedProducts = [...products].sort((a, b) => {
    const categoryA = a.category?.toLowerCase() ?? "";
    const categoryB = b.category?.toLowerCase() ?? "";
    const orderA = categoryOrder[categoryA] ?? Number.MAX_SAFE_INTEGER;
    const orderB = categoryOrder[categoryB] ?? Number.MAX_SAFE_INTEGER;

    if (orderA !== orderB) {
      return orderA - orderB;
    }

    return a.brand.localeCompare(b.brand);
  });

  return { products: sortedProducts, loading };
}
