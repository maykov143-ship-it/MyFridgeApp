import NotificationBell from '../notifications/NotificationBell'

import { useAuthStore } from '../../store/authStore'

const Header = () => {

  const { logout } = useAuthStore()

  return (
    <header className="
      h-[90px]
      bg-white
      border-b border-gray-100

      flex items-center
      justify-between

      px-8
      sticky top-0
      z-40
    ">

      <div>

        <h1 className="
          text-3xl
          font-bold
        ">
          My Fridge
        </h1>

        <p className="
          text-gray-500
          text-sm
        ">
          Manage your products
        </p>

      </div>

      <div className="
        flex items-center
        gap-4
      ">

        <NotificationBell />

        <a href="/profile">

          <button className="
            w-11 h-11
            rounded-full
            bg-gray-100
            text-lg
          ">
            👤
          </button>

        </a>

        <button
          onClick={logout}
          className="
            bg-red-500
            text-white
            px-5 py-3
            rounded-2xl
          "
        >
          Logout
        </button>

      </div>

    </header>
  )
}

export default Header