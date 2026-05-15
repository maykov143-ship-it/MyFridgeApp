import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  {
    name: 'Proteins',
    value: 40,
  },
  {
    name: 'Fats',
    value: 30,
  },
  {
    name: 'Carbs',
    value: 30,
  },
]

const COLORS = [
  '#111111',
  '#444444',
  '#888888',
]

const BJUChart = () => {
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
        BJU Ratio
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
          >

            {data.map((_, index) => (

              <Cell
                key={index}
                fill={COLORS[index]}
              />

            ))}

          </Pie>

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>

    </div>
  )
}

export default BJUChart