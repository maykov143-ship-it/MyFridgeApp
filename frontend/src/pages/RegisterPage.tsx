import { useState } from 'react'

import { useNavigate } from 'react-router-dom'

const RegisterPage = () => {

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleRegister = async () => {

    navigate('/login')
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
          Register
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
            onClick={handleRegister}
            className="
              bg-black text-white
              py-4 rounded-xl
            "
          >
            Register
          </button>

          <button
            onClick={() => navigate('/login')}
            className="
              text-gray-500
            "
          >
            Already have account
          </button>

        </div>

      </div>

    </div>
  )
}

export default RegisterPage