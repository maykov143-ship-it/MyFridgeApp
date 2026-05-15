import { useState } from 'react'

import { useNavigate } from 'react-router-dom'

import { useAuthStore } from '../store/authStore'

const LoginPage = () => {

  const navigate = useNavigate()

  const { login } = useAuthStore()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async () => {

    const fakeToken = 'jwt-token'

    login(fakeToken)

    navigate('/')
  }

  return (
    <div className="
      min-h-screen
      flex items-center justify-center
      bg-gray-100
    ">

      <div className="
        bg-white
        p-10
        rounded-2xl
        shadow-sm
        w-[400px]
      ">

        <h1 className="
          text-3xl font-bold
          mb-8 text-center
        ">
          Login
        </h1>

        <div className="flex flex-col gap-4">

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
              border border-gray-200
              rounded-xl
              p-4
            "
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
              border border-gray-200
              rounded-xl
              p-4
            "
          />

          <button
            onClick={handleLogin}
            className="
              bg-black text-white
              py-4 rounded-xl
            "
          >
            Login
          </button>

          <button
            onClick={() => navigate('/register')}
            className="
              text-gray-500
            "
          >
            Create account
          </button>

        </div>

      </div>

    </div>
  )
}

export default LoginPage