const notifications = [
  {
    id: 1,
    text: 'Milk expires tomorrow',
  },
  {
    id: 2,
    text: 'Chicken expires in 2 days',
  },
]

const NotificationsDropdown = () => {
  return (
    <div className="
      absolute
      top-14
      right-0
      w-[320px]

      bg-white
      rounded-2xl
      shadow-lg
      p-5
      z-50
    ">

      <h2 className="
        text-xl font-bold
        mb-4
      ">
        Notifications
      </h2>

      <div className="flex flex-col gap-3">

        {notifications.map((notification) => (

          <div
            key={notification.id}
            className="
              border border-gray-100
              rounded-xl
              p-4
            "
          >
            {notification.text}
          </div>

        ))}

      </div>

    </div>
  )
}

export default NotificationsDropdown