import React, { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const NewsLetterBox = () => {

  const { backendUrl } = useContext(ShopContext);
  const [email, setEmail] = useState('');

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    // Subscribe user to newsletter to enable 20% discount
    try {
      const response = await axios.post(backendUrl + '/api/user/subscribe', { email });
      if (response.data.success) {
        toast.success(response.data.message);
        setEmail('');
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  return (
    <div className='text-center'>
      <p className='text-2xl font-medium text-gray-800'>Subscribe now & get 20% off</p>
      <p className='text-gray-400 mt-3'>Get latest updates and offers directly! for our subscribers we offer 20% discount on first order</p>

      <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto mt-6 border pl-3'>

        <input className='w-full sm:flex-1 outline-none' type="email" placeholder='Enter your email' required value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type='submit' className='bg-black text-white text-xs px-10 py-4'>Subscribe</button>

      </form>

    </div>
  )
}

export default NewsLetterBox
