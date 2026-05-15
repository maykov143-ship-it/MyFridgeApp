interface Props {
  title: string
  image: string
  time: string
}

const RecipeCard = ({
  title,
  image,
  time,
}: Props) => {
  return (
    <div className="
      bg-white
      rounded-2xl
      overflow-hidden
      shadow-sm
    ">

      <img
        src={image}
        alt={title}
        className="
          w-full
          h-[200px]
          object-cover
        "
      />

      <div className="p-5">

        <h2 className="
          text-xl font-bold
          mb-2
        ">
          {title}
        </h2>

        <p className="text-gray-500 mb-4">
          Cooking time: {time}
        </p>

        <button className="
          bg-black text-white
          px-5 py-3 rounded-xl
        ">
          View Recipe
        </button>

      </div>

    </div>
  )
}

export default RecipeCard