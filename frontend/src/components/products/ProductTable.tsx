import { useEffect, useMemo, useState } from 'react'

import toast from 'react-hot-toast'

import { useProductStore } from '../../store/productStore'

import AddProductModal from './AddProductModal'
import ProductFilters from './ProductFilters'

import EmptyState from '../common/EmptyState'

const ProductTable = () => {

  const {
    products,
    fetchProducts,
    removeProduct,
  } = useProductStore()

  const [open, setOpen] = useState(false)

  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  const filteredProducts = useMemo(() => {

    return products.filter((product) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
    )

  }, [products, search])

  return (
    <div>

      <div className="
        flex justify-between
        items-center
        mb-6
      ">

        <div>

          <h2 className="
            text-3xl font-bold
          ">
            Products
          </h2>

          <p className="
            text-gray-500
          ">
            Manage your fridge items
          </p>

        </div>

        <button
          onClick={() => setOpen(true)}
          className="
            bg-black
            text-white

            px-6 py-4
            rounded-2xl

            font-medium
          "
        >
          + Add Product
        </button>

      </div>

      <ProductFilters
        search={search}
        setSearch={setSearch}
      />

      <div className="
        bg-white
        rounded-3xl
        shadow-sm
        overflow-hidden
      ">

        <table className="w-full">

          <thead className="bg-gray-50">

            <tr>

              <th className="text-left p-5">
                Product
              </th>

              <th className="text-left p-5">
                Quantity
              </th>

              <th className="text-left p-5">
                Calories
              </th>

              <th className="text-left p-5">
                Proteins
              </th>

              <th className="text-left p-5">
                Expiration
              </th>

              <th className="text-left p-5">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredProducts.length === 0 ? (

              <tr>

                <td colSpan={6}>

                  <EmptyState
                    title="No products yet"
                  />

                </td>

              </tr>

            ) : (

              filteredProducts.map((product) => (

                <tr
                  key={product.id}
                  className="
                    border-t border-gray-100
                    hover:bg-gray-50
                    hover:scale-[1.005]
                    transition
                  "
                >

                  <td className="p-5 font-medium">
                    {product.name}
                  </td>

                  <td className="p-5">
                    {product.quantity}
                  </td>

                  <td className="p-5">
                    {product.calories}
                  </td>

                  <td className="p-5">
                    {product.proteins}
                  </td>

                  <td className="p-5">
                    {product.expiration_date}
                  </td>

                  <td className="p-5">

                    <button
                      onClick={() => {

                        removeProduct(product.id)

                        toast.success(
                          'Product deleted'
                        )
                      }}
                      className="
                        bg-red-500
                        text-white

                        px-4 py-2
                        rounded-xl
                      "
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      {open && (
        <AddProductModal
          onClose={() => setOpen(false)}
        />
      )}

    </div>
  )
}

export default ProductTable