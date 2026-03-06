// src/stores/useProductStore.ts
import { create } from "zustand";

export interface ProductType {
  id?: number;
  productId?: number | null;
  productName: string;
  description: string;
  price: number;
}

interface ProductState {
  products: ProductType[];
  isLoading: boolean;
  setProducts: (products: ProductType[]) => void;
  setIsLoading: (isLoading: boolean) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  isLoading: false,
  setProducts: (products) => set({ products }),
  setIsLoading: (isLoading) => set({ isLoading }),
}));
