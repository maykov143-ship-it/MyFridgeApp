import DashboardLayout from '../layouts/DashboardLayout'

import AnalyticsCard from '../components/analytics/AnalyticsCard'

import CaloriesChart from '../components/analytics/CaloriesChart'
import BJUChart from '../components/analytics/BJUChart'

const AnalyticsPage = () => {
  return (
    <DashboardLayout>

      <div>

        <h1 className="
          text-3xl font-bold
          mb-8
        ">
          Analytics
        </h1>

        <div className="
          grid
          md:grid-cols-4
          grid-cols-1
          gap-5
          mb-8
        ">

          <AnalyticsCard
            title="Calories"
            value="2450"
          />

          <AnalyticsCard
            title="Proteins"
            value="180g"
          />

          <AnalyticsCard
            title="Fats"
            value="90g"
          />

          <AnalyticsCard
            title="Carbs"
            value="220g"
          />

        </div>

        <div className="
          grid
          md:grid-cols-2
          grid-cols-1
          gap-5
        ">

          <CaloriesChart />

          <BJUChart />

        </div>

      </div>

    </DashboardLayout>
  )
}

export default AnalyticsPage