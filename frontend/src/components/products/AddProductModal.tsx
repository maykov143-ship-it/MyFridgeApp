import { useState } from 'react'

import toast from 'react-hot-toast'

import { useProductStore } from '../../store/productStore'

interface Props {
  onClose: () => void
}

const AddProductModal = ({
  onClose,
}: Props) => {

  const { addProduct } = useProductStore()

  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [expirationDate, setExpirationDate] = useState('')

  const handleSubmit = async () => {

    if (!name || !expirationDate) {
      toast.error('Fill all fields')
      return
    }

    await addProduct({
      name,
      quantity,
      expiration_date: expirationDate,

      calories: 0,
      proteins: 0,
      fats: 0,
      carbs: 0,
    })

    toast.success('Product added')

    onClose()
  }

  return (
    <div className="
      fixed inset-0
      bg-black/40
      flex items-center justify-center
      z-50
    ">

      <div className="
        bg-white
        w-[500px]
        rounded-3xl
        p-8
        shadow-xl
      ">

        <div className="
          flex items-center
          justify-between
          mb-8
        ">

          <h2 className="
            text-3xl font-bold
          ">
            Add Product
          </h2>

          <button
            onClick={onClose}
            className="
              text-2xl
              text-gray-400
            "
          >
            ×
          </button>

        </div>

        <div className="
          flex flex-col
          gap-5
        ">

          <div>

            <label className="
              block mb-2
              font-medium
            ">
              Product Name
            </label>

            <input
              type="text"
              placeholder="Milk"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="
                w-full
                border border-gray-200
                rounded-2xl
                p-4
              "
            />

          </div>

          <div>

            <label className="
              block mb-2
              font-medium
            ">
              Quantity
            </label>

            <input
              type="number"
              value={quantity}
              onChange={(e) =>
                setQuantity(Number(e.target.value))
              }
              className="
                w-full
                border border-gray-200
                rounded-2xl
                p-4
              "
            />

          </div>

          <div>

            <label className="
              block mb-2
              font-medium
            ">
              Expiration Date
            </label>

            <input
              type="date"
              value={expirationDate}
              onChange={(e) =>
                setExpirationDate(e.target.value)
              }
              className="
                w-full
                border border-gray-200
                rounded-2xl
                p-4
              "
            />

          </div>

          <button
            onClick={handleSubmit}
            className="
              bg-black
              text-white
              rounded-2xl
              py-4
              mt-4
              text-lg
              font-medium
            "
          >
            Add Product
          </button>

        </div>

      </div>

    </div>
  )
}

export default AddProductModal