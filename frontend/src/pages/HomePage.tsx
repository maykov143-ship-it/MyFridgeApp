import { motion } from 'framer-motion'

import DashboardLayout from '../layouts/DashboardLayout'

import StatsCard from '../components/dashboard/StatsCard'
import RecentProducts from '../components/dashboard/RecentProducts'
import QuickActions from '../components/dashboard/QuickActions'

const HomePage = () => {
  return (
    <DashboardLayout>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >

        <h1 className="
          text-3xl font-bold
          mb-8
        ">
          Dashboard
        </h1>

        <div className="
          grid
          md:grid-cols-4
          grid-cols-1
          gap-5
          mb-8
        ">

          <StatsCard
            title="Products"
            value="24"
            subtitle="In your fridge"
          />

          <StatsCard
            title="Calories"
            value="2450"
            subtitle="Total calories"
          />

          <StatsCard
            title="Expiring"
            value="5"
            subtitle="Products expiring soon"
          />

          <StatsCard
            title="Recipes"
            value="18"
            subtitle="Available recipes"
          />

        </div>

        <div className="
          grid
          md:grid-cols-2
          grid-cols-1
          gap-5
        ">

          <RecentProducts />

          <QuickActions />

        </div>

      </motion.div>

    </DashboardLayout>
  )
}

export default HomePage