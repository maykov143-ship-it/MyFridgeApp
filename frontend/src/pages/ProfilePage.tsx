import DashboardLayout from '../layouts/DashboardLayout'

const ProfilePage = () => {
  return (
    <DashboardLayout>

      <div className="
        max-w-[700px]
      ">

        <div className="
          bg-white
          rounded-3xl
          p-10
          shadow-sm
        ">

          <div className="
            flex items-center
            gap-6
            mb-8
          ">

            <div className="
              w-28 h-28
              rounded-full
              bg-gray-100

              flex items-center
              justify-center

              text-5xl
            ">
              👤
            </div>

            <div>

              <h1 className="
                text-4xl font-bold
                mb-2
              ">
                John Doe
              </h1>

              <p className="
                text-gray-500
              ">
                john@example.com
              </p>

            </div>

          </div>

          <div className="
            grid
            md:grid-cols-2
            grid-cols-1
            gap-5
            mb-8
          ">

            <div className="
              bg-gray-50
              rounded-2xl
              p-6
            ">

              <p className="
                text-gray-500
                mb-2
              ">
                Products Added
              </p>

              <h2 className="
                text-4xl font-bold
              ">
                124
              </h2>

            </div>

            <div className="
              bg-gray-50
              rounded-2xl
              p-6
            ">

              <p className="
                text-gray-500
                mb-2
              ">
                Recipes Cooked
              </p>

              <h2 className="
                text-4xl font-bold
              ">
                42
              </h2>

            </div>

          </div>

          <div className="
            flex flex-col
            gap-5
          ">

            <input
              type="text"
              placeholder="Full Name"
              className="
                border border-gray-200
                rounded-2xl
                p-4
              "
            />

            <input
              type="email"
              placeholder="Email"
              className="
                border border-gray-200
                rounded-2xl
                p-4
              "
            />

            <button className="
              bg-black
              text-white
              py-4
              rounded-2xl
            ">
              Update Profile
            </button>

          </div>

        </div>

      </div>

    </DashboardLayout>
  )
}

export default ProfilePage