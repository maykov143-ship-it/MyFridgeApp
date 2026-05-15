import AppRouter from './router/AppRouter'

import { Toaster } from 'react-hot-toast'

import GlobalLoader from './components/common/GlobalLoader'

function App() {
  return (
    <>

      <Toaster
        position="top-right"
      />

      <GlobalLoader />

      <AppRouter />

    </>
  )
}

export default App