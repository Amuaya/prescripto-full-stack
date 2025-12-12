import axios from 'axios'
import React, { useContext, useState } from 'react'
import { DoctorContext } from '../context/DoctorContext'
import { AdminContext } from '../context/AdminContext'
import { toast } from 'react-toastify'

const Login = () => {

  const ADMIN = 'Admin'
  const SERVICE = 'Service Person'

  const [state, setState] = useState(ADMIN)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const { setDToken } = useContext(DoctorContext)
  const { setAToken } = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (state === ADMIN) {
        const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
        if (data.success) {
          setAToken(data.token)
          localStorage.setItem('aToken', data.token)
        } else {
          toast.error(data.message)
        }
      } else {
        // Service Person uses the same backend route as Doctor for now
        const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
        if (data.success) {
          setDToken(data.token)
          localStorage.setItem('dToken', data.token)
        } else {
          toast.error(data.message)
        }
      }
    } catch (err) {
      console.error('Login error', err)
      toast.error('Login failed — check credentials and try again.')
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
        <p className='text-2xl font-semibold m-auto'>
          <span className='text-primary'>{state}</span> Login
        </p>

        <div className='w-full '>
          <label className='block text-sm'>Email</label>
          <input onChange={(e) => setEmail(e.target.value)} value={email} className='border border-[#DADADA] rounded w-full p-2 mt-1' type="email" required />
        </div>

        <div className='w-full '>
          <label className='block text-sm'>Password</label>
          <input onChange={(e) => setPassword(e.target.value)} value={password} className='border border-[#DADADA] rounded w-full p-2 mt-1' type="password" required />
        </div>

        <button type="submit" className='text-black w-full py-2 rounded-md text-base bg-primary/10 hover:bg-primary/20'>
          Login
        </button>

        <div className='text-sm w-full text-center mt-2'>
          {state === ADMIN ? (
            <p>
              Service Person Login?{' '}
              <span onClick={() => setState(SERVICE)} className='text-primary underline cursor-pointer'>
                Click here
              </span>
            </p>
          ) : (
            <p>
              Admin Login?{' '}
              <span onClick={() => setState(ADMIN)} className='text-primary underline cursor-pointer'>
                Click here
              </span>
            </p>
          )}
        </div>
      </div>
    </form>
  )
}

export default Login
