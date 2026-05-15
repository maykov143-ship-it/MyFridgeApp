import DashboardLayout from '../layouts/DashboardLayout'

const SettingsPage = () => {
  return (
    <DashboardLayout>

      <div>

        <h1 className="
          text-3xl font-bold
          mb-8
        ">
          Settings
        </h1>

        <div className="
          grid
          lg:grid-cols-2
          grid-cols-1
          gap-6
        ">

          <div className="
            bg-white
            rounded-3xl
            p-8
            shadow-sm
          ">

            <h2 className="
              text-2xl font-bold
              mb-6
            ">
              Notifications
            </h2>

            <div className="
              flex flex-col
              gap-5
            ">

              <div className="
                flex items-center
                justify-between
              ">

                <div>

                  <h3 className="font-semibold">
                    Expiration alerts
                  </h3>

                  <p className="
                    text-sm text-gray-500
                  ">
                    Notify before expiration
                  </p>

                </div>

                <input
                  type="checkbox"
                  defaultChecked
                  className="
                    w-5 h-5
                  "
                />

              </div>

              <div className="
                flex items-center
                justify-between
              ">

                <div>

                  <h3 className="font-semibold">
                    Recipe suggestions
                  </h3>

                  <p className="
                    text-sm text-gray-500
                  ">
                    Recommend recipes
                  </p>

                </div>

                <input
                  type="checkbox"
                  defaultChecked
                  className="
                    w-5 h-5
                  "
                />

              </div>

            </div>

          </div>

          <div className="
            bg-white
            rounded-3xl
            p-8
            shadow-sm
          ">

            <h2 className="
              text-2xl font-bold
              mb-6
            ">
              Appearance
            </h2>

            <div className="
              flex flex-col
              gap-5
            ">

              <button className="
                bg-black
                text-white
                py-4
                rounded-2xl
              ">
                Light Mode
              </button>

              <button className="
                bg-gray-100
                py-4
                rounded-2xl
              ">
                Dark Mode
              </button>

            </div>

          </div>

          <div className="
            bg-white
            rounded-3xl
            p-8
            shadow-sm
          ">

            <h2 className="
              text-2xl font-bold
              mb-6
            ">
              Account
            </h2>

            <div className="
              flex flex-col
              gap-5
            ">

              <input
                type="text"
                placeholder="Username"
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
                Save Changes
              </button>

            </div>

          </div>

          <div className="
            bg-white
            rounded-3xl
            p-8
            shadow-sm
          ">

            <h2 className="
              text-2xl font-bold
              mb-6
            ">
              Danger Zone
            </h2>

            <button className="
              bg-red-500
              text-white
              py-4
              px-6
              rounded-2xl
            ">
              Delete Account
            </button>

          </div>

        </div>

      </div>

    </DashboardLayout>
  )
}

export default SettingsPage