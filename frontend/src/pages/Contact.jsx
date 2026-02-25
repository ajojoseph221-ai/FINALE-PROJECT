import React, { useContext, useEffect, useState } from 'react'
import NewsletterBox from '../components/NewsletterBox'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import axios from 'axios'
import { ShopContext } from '../context/ShopContext'
import { toast } from 'react-toastify'

const Contact = () => {

  const { backendUrl } = useContext(ShopContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [type, setType] = useState('Suggestion');
  const [message, setMessage] = useState('');
  const [feedbackList, setFeedbackList] = useState([]);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post(backendUrl + '/api/feedback/add', { name, email, type, message });
      if (response.data.success) {
        toast.success(response.data.message);
        setMessage('');
        fetchFeedback(); // Refresh list to see if it appears (though only replied ones might be intended, showing all for now or handled by list logic)
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  const fetchFeedback = async () => {
    try {
      const response = await axios.get(backendUrl + '/api/feedback/list');
      if (response.data.success) {
        // Filter to show only those with admin replies
        const replied = response.data.feedback.filter(item => item.adminReply);
        setFeedbackList(replied);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  useEffect(() => {
    fetchFeedback();
  }, [])

  return (
    <div>

      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT '} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[480px]' src={assets.herocontact} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className=' text-gray-500'>54709 Willms Station <br /> Suite 350, Washington, USA</p>
          <p className=' text-gray-500'>Tel: (415) 555-0132 <br /> Email: admin@forever.com</p>

          <p className='font-semibold text-xl text-gray-600 mt-4'>Feedback & Support</p>
          <p className='text-gray-500'>We value your feedback. Send us your suggestions, comments, or complaints.</p>

          <form onSubmit={onSubmitHandler} className='flex flex-col gap-4 w-full'>
            <input required onChange={(e) => setName(e.target.value)} value={name} type="text" placeholder='Name' className='border border-gray-300 rounded py-2 px-3 w-full' />
            <input required onChange={(e) => setEmail(e.target.value)} value={email} type="email" placeholder='Email' className='border border-gray-300 rounded py-2 px-3 w-full' />
            <select onChange={(e) => setType(e.target.value)} value={type} className='border border-gray-300 rounded py-2 px-3 w-full'>
              <option value="Suggestion">Suggestion</option>
              <option value="Comment">Comment on Service</option>
              <option value="Complaint">Complaint</option>
            </select>
            <textarea required onChange={(e) => setMessage(e.target.value)} value={message} placeholder='Message' className='border border-gray-300 rounded py-2 px-3 w-full' rows='4'></textarea>
            <button type='submit' className='bg-black text-white py-2 px-4 active:bg-gray-700'>Submit Feedback</button>
          </form>

        </div>
      </div>

      {feedbackList.length > 0 && (
        <div className='my-10'>
          <div className='text-center text-2xl mb-4'>
            <Title text1={'RECENT '} text2={'FEEDBACK'} />
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-10'>
            {feedbackList.map((item, index) => (
              <div key={index} className='border p-4 rounded shadow-sm bg-gray-50'>
                <div className='flex justify-between items-center mb-2'>
                  <span className={`px-2 py-1 rounded text-xs text-white ${item.type === 'Complaint' ? 'bg-red-500' : item.type === 'Suggestion' ? 'bg-blue-500' : 'bg-green-500'}`}>{item.type}</span>
                  <span className='text-xs text-gray-500'>{new Date(item.date).toLocaleDateString()}</span>
                </div>
                <p className='font-semibold text-sm mb-1'>{item.name}</p>
                <p className='text-sm text-gray-700 mb-3'>"{item.message}"</p>
                {item.adminReply && (
                  <div className='bg-white p-3 border-l-4 border-black text-sm'>
                    <p className='font-bold text-xs mb-1'>Admin Reply:</p>
                    <p className='text-gray-600'>{item.adminReply}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <NewsletterBox />
    </div>
  )
}

export default Contact
