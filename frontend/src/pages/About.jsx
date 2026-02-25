import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>

      {/* About Us Title Section */}
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      {/* About Content Section */}
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        {/* Left Side - Image */}
        <img className='w-full md:max-w-[450px]' src={assets.heroabout} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Welcome to Book Heaven, your number one source for all things books. We're dedicated to giving you the very best of literature, with a focus on dependability, customer service, and uniqueness.</p>
          <p>Founded in 2020, Book Heaven has come a long way from its beginnings in a home office. When we first started out, our passion for "Books for Everyone" drove us to do intense research, and gave us the impetus to turn hard work and inspiration into to a booming online store. We now serve customers all over the world, and are thrilled to be a part of the eco-friendly wing of the fashion (books in this case!) industry.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission is to provide an accessible platform for book lovers to explore, discover, and purchase their favorite reads with ease. We aim to foster a community of readers and promote the joy of reading across all ages.</p>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>We meticulously select and vet every book to ensure it meets our high standards of quality and readability.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>With our user-friendly interface and hassle-free ordering process, shopping for your next read has never been easier.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
        </div>
      </div>

      {/* Newsletter Subscription */}
      <NewsletterBox />

    </div>
  )
}

export default About
