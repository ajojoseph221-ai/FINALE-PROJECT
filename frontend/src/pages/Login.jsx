import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {

  // State to manage the current view (Login or Sign Up)
  const [currentState, setCurrentState] = useState('Login');

  // Accessing context values for authentication and navigation
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext);

  // Form state variables
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('') // New state for confirm password
  const [email, setEmail] = useState('')

  // Function to handle form submission
  // Function to handle form submission
  const onSubmitHandler = async (event) => {
    event.preventDefault(); // Prevent default form submission behavior
    try {
      if (currentState === 'Sign Up') {
        // --- SIGN UP LOGIC ---

        // 1. Validate Password Strength
        if (password.length < 8) {
          toast.error("Password must be at least 8 characters");
          return;
        }

        // 2. Validate Password Match
        if (password !== confirmPassword) {
          toast.error("Password mismatch");
          return;
        }

        // 2. Call Register API
        const response = await axios.post(backendUrl + '/api/user/register', { name, email, password })

        if (response.data.success) {
          // 3. On Success: switch to Login state
          toast.success("Sign up successful! Please login.");
          setCurrentState('Login');

          // Clear all form fields
          setName('');
          setEmail('');
          setPassword('');
          setConfirmPassword('');
        } else {
          if (response.data.message === "User already exists") {
            toast.error("You already have an account, please Login", { autoClose: 5000 });
            setCurrentState('Login');
          } else {
            toast.error(response.data.message)
          }
        }

      } else {
        // --- LOGIN LOGIC ---
        const response = await axios.post(backendUrl + '/api/user/login', { email, password })

        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
        } else {
          if (response.data.message === "User does not exist") {
            toast.error("User account not found, Please Sign up", { autoClose: 5000 })
            setCurrentState('Sign Up')
          } else {
            toast.error(response.data.message)
          }
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

  // Effect to redirect to Home page if a token exists (User is logged in)
  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [token])

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{currentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
      </div>

      {/* Name Input - Only for Sign Up */}
      {currentState === 'Login' ? '' : <input onChange={(e) => setName(e.target.value)} value={name} type="text" className='w-full px-3 py-2 border border-gray-800' placeholder='Name' required />}

      {/* Email Input */}
      <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" className='w-full px-3 py-2 border border-gray-800' placeholder='Email' required />

      {/* Password Input */}
      <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" className='w-full px-3 py-2 border border-gray-800' placeholder='Password' required />

      {/* Confirm Password Input - Only for Sign Up */}
      {currentState === 'Sign Up' ? (
        <input onChange={(e) => setConfirmPassword(e.target.value)} value={confirmPassword} type="password" className='w-full px-3 py-2 border border-gray-800' placeholder='Confirm Password' required />
      ) : null}

      <div className='w-full flex justify-between text-sm mt-[-8px]'>
        <p className='cursor-pointer'>Forgot your password?</p>

        {/* Toggle between Login and Sign Up views */}
        {
          currentState === 'Login'
            ? <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer'>Create account</p>
            : <p onClick={() => setCurrentState('Login')} className='cursor-pointer'>Login Here</p>
        }
      </div>

      {/* Submit Button */}
      <button className='bg-black text-white font-light px-8 py-2 mt-4'>{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>
    </form>
  )
}

export default Login
