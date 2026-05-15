const QuickActions = () => {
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
        Quick Actions
      </h2>

      <div className="
        grid grid-cols-2
        gap-4
      ">

        <button className="
          bg-black text-white
          p-5 rounded-xl
        ">
          Add Product
        </button>

        <button className="
          bg-gray-100
          p-5 rounded-xl
        ">
          View Recipes
        </button>

        <button className="
          bg-gray-100
          p-5 rounded-xl
        ">
          Analytics
        </button>

        <button className="
          bg-gray-100
          p-5 rounded-xl
        ">
          Notifications
        </button>

      </div>

    </div>
  )
}

export default QuickActions