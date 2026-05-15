import api from './axios'

export const getProducts = async () => {

  try {

    const response =
      await api.get('/products')

    return response.data

  } catch {

    return []
  }
}

export const createProduct = async (
  data: any
) => {

  try {

    const response =
      await api.post(
        '/products',
        data
      )

    return response.data

  } catch {

    return data
  }
}

export const deleteProduct = async (
  id: number
) => {

  try {

    const response =
      await api.delete(
        `/products/${id}`
      )

    return response.data

  } catch {

    return true
  }
}