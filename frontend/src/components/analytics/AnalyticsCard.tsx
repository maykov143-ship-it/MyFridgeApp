interface Props {
  title: string
  value: string
}

const AnalyticsCard = ({
  title,
  value,
}: Props) => {
  return (
    <div className="
      bg-white
      rounded-2xl
      p-6
      shadow-sm
    ">

      <h3 className="
        text-gray-500
        mb-3
      ">
        {title}
      </h3>

      <p className="
        text-4xl
        font-bold
      ">
        {value}
      </p>

    </div>
  )
}

export default AnalyticsCard