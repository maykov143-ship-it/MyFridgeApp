import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {

  const location = useLocation()

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/',
      icon: '🏠',
    },
    {
      name: 'Products',
      path: '/products',
      icon: '🥛',
    },
    {
      name: 'Analytics',
      path: '/analytics',
      icon: '📊',
    },
    {
      name: 'Recipes',
      path: '/recipes',
      icon: '🍳',
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: '⚙️',
    },
  ]

  return (
    <div
      className="
        w-[260px]
        h-screen

        bg-white
        border-r border-gray-100

        p-6

        fixed left-0 top-0

        hidden md:block
      "
    >

      <div className="mb-10">

        <h1 className="
          text-3xl
          font-bold
          mb-2
        ">
          🧊 My Fridge
        </h1>

        <p className="
          text-gray-500
        ">
          Smart food tracker
        </p>

      </div>

      <nav className="
        flex flex-col
        gap-2
      ">

        {menuItems.map((item) => (

          <Link
            key={item.path}
            to={item.path}
            className={`
              flex items-center
              gap-4

              p-4
              rounded-2xl

              transition-all
              hover:scale-[1.02]

              ${
                location.pathname === item.path
                  ? 'bg-black text-white'
                  : 'hover:bg-gray-100'
              }
            `}
          >

            <span className="text-xl">
              {item.icon}
            </span>

            <span className="font-medium">
              {item.name}
            </span>

          </Link>

        ))}

      </nav>

    </div>
  )
}

export default Sidebar