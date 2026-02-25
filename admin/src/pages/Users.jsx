import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const Users = ({ token }) => {

    const [users, setUsers] = useState([])
    const backendUrl = 'http://localhost:4001'

    // State for confirmation popup
    const [showPopup, setShowPopup] = useState(false)
    const [userToDelete, setUserToDelete] = useState(null)

    const fetchUsers = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/user/list', { headers: { token } })
            if (response.data.success) {
                setUsers(response.data.users)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    // Function to trigger popup
    const confirmRemoveUser = (id) => {
        setUserToDelete(id)
        setShowPopup(true)
    }

    // Function to remove a user
    const removeUser = async () => {
        try {
            const response = await axios.post(backendUrl + '/api/user/remove', { id: userToDelete }, { headers: { token } })
            if (response.data.success) {
                toast.success(response.data.message)
                await fetchUsers();
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        } finally {
            setShowPopup(false)
            setUserToDelete(null)
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    return (
        <>
            <p className='mb-2'>All Users List</p>
            <div className='flex flex-col gap-2'>

                {/* List Table Title */}
                <div className='hidden md:grid grid-cols-[1fr_3fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
                    <b>Name</b>
                    <b>Email</b>
                    <b className='text-center'>Action</b>
                </div>

                {/* Users List */}
                {users.map((item, index) => (
                    <div className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr] items-center gap-2 py-1 px-2 border text-sm' key={index}>
                        <p>{item.name}</p>
                        <p>{item.email}</p>
                        <p onClick={() => confirmRemoveUser(item._id)} className='text-right md:text-center cursor-pointer text-lg'>X</p>
                    </div>
                ))}

            </div>

            {/* Confirmation Popup */}
            {showPopup && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded shadow-lg text-center">
                        <p className="mb-4">Are you sure you want to remove this user?</p>
                        <div className="flex justify-center gap-4">
                            <button
                                onClick={removeUser}
                                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                            >
                                Yes
                            </button>
                            <button
                                onClick={() => setShowPopup(false)}
                                className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
                            >
                                No
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Users
