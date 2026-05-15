interface Props {
  title: string
}

const EmptyState = ({
  title,
}: Props) => {
  return (
    <div className="
      flex flex-col
      items-center
      justify-center

      py-20
    ">

      <h2 className="
        text-2xl
        font-bold
        mb-2
      ">
        {title}
      </h2>

      <p className="
        text-gray-500
      ">
        Add your first product
      </p>

    </div>
  )
}

export default EmptyState