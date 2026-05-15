import { create } from 'zustand'

import type { Product } from '../types/product'

import {
  getProducts,
  createProduct,
  deleteProduct,
} from '../api/productsApi'

interface ProductStore {

  products: Product[]

  fetchProducts: () => Promise<void>

  addProduct: (
    data: any
  ) => Promise<void>

  removeProduct: (
    id: number
  ) => Promise<void>
}

export const useProductStore =
  create<ProductStore>((set) => ({

    products: [],

    fetchProducts: async () => {

      try {

        const products =
          await getProducts()

        set({ products })

      } catch (error) {

        console.error(error)
      }
    },

    addProduct: async (data) => {

      try {

        await createProduct(data)

        const products =
          await getProducts()

        set({ products })

      } catch (error) {

        console.error(error)
      }
    },

    removeProduct: async (id) => {

      try {

        await deleteProduct(id)

        const products =
          await getProducts()

        set({ products })

      } catch (error) {

        console.error(error)
      }
    },

  }))