import { useUIStore } from '../../store/uiStore'

const GlobalLoader = () => {

  const { loading } = useUIStore()

  if (!loading) {
    return null
  }

  return (
    <div className="
      fixed
      bottom-5
      right-5

      z-[100]
    ">

      <div className="
        w-12 h-12

        border-4
        border-gray-300
        border-t-black

        rounded-full

        animate-spin
      " />

    </div>
  )
}

export default GlobalLoader