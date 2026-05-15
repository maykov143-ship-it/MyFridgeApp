import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  {
    day: 'Mon',
    calories: 1800,
  },
  {
    day: 'Tue',
    calories: 2200,
  },
  {
    day: 'Wed',
    calories: 2000,
  },
  {
    day: 'Thu',
    calories: 2400,
  },
  {
    day: 'Fri',
    calories: 2100,
  },
  {
    day: 'Sat',
    calories: 2600,
  },
  {
    day: 'Sun',
    calories: 2300,
  },
]

const CaloriesChart = () => {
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
        Weekly Calories
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <LineChart data={data}>

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="calories"
            stroke="#111111"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  )
}

export default CaloriesChart