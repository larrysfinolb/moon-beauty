import type { IProduct } from "@/types/product";

export const getProducts = async (): Promise<IProduct[]> => {
  const response = await fetch("/api/products", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();
  return data as IProduct[];
};

export const getBeautyProducts = getProducts;
