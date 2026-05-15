import { useState } from 'react'

import NotificationsDropdown from './NotificationsDropdown'

const NotificationBell = () => {

  const [open, setOpen] = useState(false)

  return (
    <div className="relative">

      <button
        onClick={() => setOpen(!open)}
        className="
          w-10 h-10
          rounded-full
          bg-gray-100
          flex items-center justify-center
        "
      >
        🔔
      </button>

      {open && (
        <NotificationsDropdown />
      )}

    </div>
  )
}

export default NotificationBell