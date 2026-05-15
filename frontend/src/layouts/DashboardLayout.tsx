import { ReactNode } from 'react'

import Sidebar from '../components/layout/Sidebar'
import Header from '../components/layout/Header'

interface Props {
  children: ReactNode
}

const DashboardLayout = ({
  children,
}: Props) => {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div
        className="
          md:ml-[250px]
          w-full
        "
      >

        <Header />

        <main className="p-8">
          {children}
        </main>

      </div>

    </div>
  )
}

export default DashboardLayout