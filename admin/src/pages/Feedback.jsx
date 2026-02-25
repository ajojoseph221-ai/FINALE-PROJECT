import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../config.js'
import { toast } from 'react-toastify'

const Feedback = ({ token, type }) => {

    const [feedbackList, setFeedbackList] = useState([]);
    const [replyText, setReplyText] = useState({}); // Store reply per feedback item

    // Fetch feedback list from backend
    const fetchFeedback = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/feedback/list', { headers: { token } });
            if (response.data.success) {
                // Filter by the type prop passed (Suggestion, Comment, Complaint)
                const filtered = response.data.feedback.filter(item => item.type === type);
                setFeedbackList(filtered);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    const handleReplyChange = (id, value) => {
        setReplyText(prev => ({ ...prev, [id]: value }));
    }

    // Submit admin reply to the feedback
    const submitReply = async (id) => {
        try {
            const response = await axios.post(backendUrl + '/api/feedback/reply', { feedbackId: id, reply: replyText[id] }, { headers: { token } });
            if (response.data.success) {
                toast.success(response.data.message);
                fetchFeedback(); // Refresh list
                setReplyText(prev => ({ ...prev, [id]: '' })); // Clear input
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    const removeFeedback = async (id) => {
        try {
            const response = await axios.post(backendUrl + '/api/feedback/remove', { id }, { headers: { token } })
            if (response.data.success) {
                toast.success(response.data.message)
                fetchFeedback()
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(() => {
        fetchFeedback();
    }, [token, type]);

    return (
        <div>
            <p className='mb-2 text-2xl font-medium'>{type}s</p>
            <div className='flex flex-col gap-2'>
                <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_2fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
                    <b>Name/Email</b>
                    <b>Message</b>
                    <b>Date</b>
                    <b>Admin Reply</b>
                    <b>Action</b>
                </div>

                {feedbackList.map((item, index) => (
                    <div className='grid grid-cols-1 md:grid-cols-[1fr_3fr_1fr_2fr_1fr] items-start gap-2 py-3 px-2 border text-sm' key={index}>
                        <div className='flex flex-col'>
                            <p className='font-medium'>{item.name}</p>
                            <p className='text-xs text-gray-500'>{item.email}</p>
                        </div>
                        <p>{item.message}</p>
                        <p>{new Date(item.date).toLocaleDateString()}</p>

                        <div className='flex flex-col gap-2'>
                            {item.adminReply ? (
                                <div className='bg-green-50 p-2 border border-green-200 rounded text-xs'>
                                    <p className='font-semibold text-green-700'>Replied:</p>
                                    <p>{item.adminReply}</p>
                                </div>
                            ) : (
                                <div className='flex flex-col gap-1'>
                                    <textarea
                                        className='border p-1 text-xs w-full'
                                        rows="2"
                                        placeholder="Write a reply..."
                                        value={replyText[item._id] || ''}
                                        onChange={(e) => handleReplyChange(item._id, e.target.value)}
                                    />
                                    <button onClick={() => submitReply(item._id)} className='bg-blue-600 text-white text-xs py-1 px-2 rounded w-fit self-end'>Send</button>
                                </div>
                            )}
                        </div>

                        <p onClick={() => removeFeedback(item._id)} className='text-right md:text-center cursor-pointer text-lg'>X</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Feedback
