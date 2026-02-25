import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
        <div className='flex flex:col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

            <div>
                <img src={assets.logo} className='mb-5  w-32' alt="" />
                <p className='w-full md:-2/3 text-gray-600'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos iste deleniti, voluptate fuga eveniet quam, amet quas impedit eos nulla cumque velit eaque hic doloremque soluta aliquam dolore pariatur enim!
                </p>
            </div>

            <div>
                <p className='text-xl font-medium mb-3 mt-12'>COMPANY</p>
                <ul className='flex flex-col gap-2 text-gray-600 mt-8'>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy policy</li>
                </ul>
            </div>

            <div>
                <p className='text-xl font-medium mb-3 mt-12'>GET IN TOUCH</p>

                <ul className='flex flex-col gap-2 text-gray-600 mt-8'>
                    <li>+1-121-231-4567 </li>
                    <li>contact@shareit.com</li>
                   
                </ul>
            </div>
        </div>
        <div>
            <hr/>
            <p className='py-5 text-sm text-center'>Copyright 2026@ Shareit.com - All rights reserved</p>
        </div>
      
    </div>
  )
}

export default Footer
