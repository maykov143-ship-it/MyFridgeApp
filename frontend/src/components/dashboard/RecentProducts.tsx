const products = [
  {
    id: 1,
    name: 'Milk',
    expiration: '2 days',
  },
  {
    id: 2,
    name: 'Chicken',
    expiration: '1 day',
  },
  {
    id: 3,
    name: 'Tomatoes',
    expiration: '4 days',
  },
]

const RecentProducts = () => {
  return (
    <div className="
      bg-white
      rounded-2xl
      p-6
      shadow-sm
    ">

      <h2 className="
        text-2xl font-bold
        mb-5
      ">
        Expiring Soon
      </h2>

      <div className="flex flex-col gap-4">

        {products.map((product) => (

          <div
            key={product.id}
            className="
              flex items-center
              justify-between
              border-b border-gray-100
              pb-3
            "
          >

            <div>

              <h3 className="font-semibold">
                {product.name}
              </h3>

              <p className="text-gray-500 text-sm">
                Expires in {product.expiration}
              </p>

            </div>

            <button className="
              bg-black text-white
              px-4 py-2 rounded-lg
            ">
              Recipes
            </button>

          </div>

        ))}

      </div>

    </div>
  )
}

export default RecentProducts