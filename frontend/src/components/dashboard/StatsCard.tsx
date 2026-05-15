interface Props {
  title: string
  value: string
  subtitle: string
}

const StatsCard = ({
  title,
  value,
  subtitle,
}: Props) => {
  return (
    <div className="
      bg-white
      rounded-2xl
      p-6
      shadow-sm
    ">

      <p className="
        text-gray-500
        mb-2
      ">
        {title}
      </p>

      <h2 className="
        text-4xl
        font-bold
        mb-2
      ">
        {value}
      </h2>

      <p className="text-sm text-gray-400">
        {subtitle}
      </p>

    </div>
  )
}

export default StatsCard