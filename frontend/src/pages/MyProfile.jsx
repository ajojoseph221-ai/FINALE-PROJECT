/**
 * MyProfile Component
 * 
 * This component displays the user's profile information, allows them to change their password,
 * and manage their saved addresses (add/remove).
 */

import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const MyProfile = () => {

    // Access global state from ShopContext
    const { token, backendUrl, navigate } = useContext(ShopContext)

    // Local state for user data, password change form, and address form
    const [userData, setUserData] = useState(null)
    const [passwordData, setPasswordData] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    })
    const [addressData, setAddressData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        street: '',
        city: '',
        state: '',
        zipcode: '',
        country: '',
        phone: ''
    })
    const [showAddressForm, setShowAddressForm] = useState(false)
    const [loading, setLoading] = useState(true) // Loading state to prevent blank page

    /**
     * Fetches the user's profile data from the backend.
     * Uses the authentication token from context.
     */
    const fetchUserProfile = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/user/get-profile', { headers: { token } })
            if (response.data.success) {
                setUserData(response.data.userData)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        } finally {
            setLoading(false) // Stop loading whether success or fail
        }
    }

    /**
     * Handles the password change form submission.
     * Validates new password match and sends request to backend.
     */
    const onChangePassword = async (e) => {
        e.preventDefault()
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            return toast.error("New passwords do not match")
        }
        try {
            const response = await axios.post(backendUrl + '/api/user/change-password', {
                userId: userData._id,
                oldPassword: passwordData.oldPassword,
                newPassword: passwordData.newPassword
            }, { headers: { token } })

            if (response.data.success) {
                toast.success(response.data.message)
                setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' }) // Reset form
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    /**
     * Handles the addition of a new address.
     * Sends the address data to the backend and refreshes the profile.
     */
    const onAddAddress = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post(backendUrl + '/api/user/add-address', { userId: userData._id, address: addressData }, { headers: { token } })
            if (response.data.success) {
                toast.success(response.data.message)
                // Reset address form
                setAddressData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    street: '',
                    city: '',
                    state: '',
                    zipcode: '',
                    country: '',
                    phone: ''
                })
                setShowAddressForm(false) // Hide form
                fetchUserProfile() // Refresh data to show new address
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    /**
     * Handles the removal of an address.
     * @param {number} index - The index of the address to remove in the array
     */
    const onRemoveAddress = async (index) => {
        try {
            const response = await axios.post(backendUrl + '/api/user/remove-address', { userId: userData._id, index }, { headers: { token } })
            if (response.data.success) {
                toast.success(response.data.message)
                fetchUserProfile() // Refresh data
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    // Effect to valid token and fetch data on mount
    useEffect(() => {
        if (!token) {
            // If no token (not logged in), redirect to login page is handled by global context or route protection,
            // but here we can force it too if needed, or just let the user see nothing.
            // Usually ShopContext might take a moment to load token from localStorage.
            // We can wait or show loading.
            setLoading(false)
        } else {
            fetchUserProfile()
        }
    }, [token])

    if (loading) {
        return <div className='border-t pt-16 text-center text-2xl'>Loading...</div>
    }

    // If no user data (and not loading), likely not logged in or error
    if (!userData) {
        return <div className='border-t pt-16 text-center text-2xl'>Please login to view your profile.</div>
    }

    return (
        <div className='border-t pt-16'>

            <div className='text-2xl mb-3'>
                <h2 className='text-3xl font-medium text-center'>My Profile</h2>
            </div>

            <div className='flex flex-col md:flex-row justify-center gap-10 mt-10 mb-20'>

                {/* Left Side: Personal Info & Password Change */}
                <div className='w-full max-w-[400px]'>

                    {/* User Details Section */}
                    <div className='bg-gray-50 p-6 rounded-lg mb-6'>
                        <div className='flex items-center gap-2 mb-4'>
                            <h3 className='text-xl font-medium'>Personal Information</h3>
                            {userData.isSubscribed && (
                                <span className='bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded'>Subscribed</span>
                            )}
                        </div>
                        <p className='mb-2'><strong>Name:</strong> {userData.name}</p>
                        <p className='mb-2'><strong>Email:</strong> {userData.email}</p>
                    </div>

                    {/* Change Password Section */}
                    <div className='bg-gray-50 p-6 rounded-lg'>
                        <h3 className='text-xl font-medium mb-4'>Change Password</h3>
                        <form onSubmit={onChangePassword} className='flex flex-col gap-3'>
                            <input type="password" placeholder='Old Password' className='border p-2 rounded' value={passwordData.oldPassword} onChange={(e) => setPasswordData({ ...passwordData, oldPassword: e.target.value })} required />
                            <input type="password" placeholder='New Password' className='border p-2 rounded' value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} required />
                            <input type="password" placeholder='Confirm New Password' className='border p-2 rounded' value={passwordData.confirmPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} required />
                            <button type='submit' className='bg-black text-white py-2 rounded hover:bg-gray-800 transition'>Update Password</button>
                        </form>
                    </div>
                </div>

                {/* Right Side: Address Management */}
                <div className='w-full max-w-[500px]'>
                    <div className='flex justify-between items-center mb-4'>
                        <h3 className='text-xl font-medium'>Saved Addresses</h3>
                        <button onClick={() => setShowAddressForm(!showAddressForm)} className='text-sm bg-black text-white px-4 py-2 rounded'>
                            {showAddressForm ? 'Cancel' : '+ Add Address'}
                        </button>
                    </div>

                    {/* Add Address Form - toggled by button */}
                    {showAddressForm && (
                        <form onSubmit={onAddAddress} className='bg-gray-50 p-4 rounded-lg mb-6 flex flex-col gap-3'>
                            <div className='flex gap-3'>
                                <input required onChange={(e) => setAddressData({ ...addressData, firstName: e.target.value })} value={addressData.firstName} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='First name' />
                                <input required onChange={(e) => setAddressData({ ...addressData, lastName: e.target.value })} value={addressData.lastName} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Last name' />
                            </div>
                            <input required onChange={(e) => setAddressData({ ...addressData, email: e.target.value })} value={addressData.email} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="email" placeholder='Email address' />
                            <input required onChange={(e) => setAddressData({ ...addressData, street: e.target.value })} value={addressData.street} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Street' />
                            <div className='flex gap-3'>
                                <input required onChange={(e) => setAddressData({ ...addressData, city: e.target.value })} value={addressData.city} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='City' />
                                <input required onChange={(e) => setAddressData({ ...addressData, state: e.target.value })} value={addressData.state} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='State' />
                            </div>
                            <div className='flex gap-3'>
                                <input required onChange={(e) => setAddressData({ ...addressData, zipcode: e.target.value })} value={addressData.zipcode} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="number" placeholder='Zipcode' />
                                <input required onChange={(e) => setAddressData({ ...addressData, country: e.target.value })} value={addressData.country} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Country' />
                            </div>
                            <input required onChange={(e) => setAddressData({ ...addressData, phone: e.target.value })} value={addressData.phone} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="number" placeholder='Phone' />
                            <button type='submit' className='bg-black text-white py-2 rounded mt-2'>Save Address</button>
                        </form>
                    )}

                    {/* List of Saved Addresses */}
                    <div className='flex flex-col gap-4'>
                        {userData.addresses && userData.addresses.map((addr, index) => (
                            <div key={index} className='p-4 border rounded flex justify-between items-start'>
                                <div className='text-sm text-gray-600'>
                                    <p className='font-medium text-black'>{addr.firstName} {addr.lastName}</p>
                                    <p>{addr.street}</p>
                                    <p>{addr.city}, {addr.state} {addr.zipcode}</p>
                                    <p>{addr.country}</p>
                                    <p>{addr.phone}</p>
                                </div>
                                <button onClick={() => onRemoveAddress(index)} className='text-red-500 text-xs hover:underline'>Remove</button>
                            </div>
                        ))}
                        {(!userData.addresses || userData.addresses.length === 0) && !showAddressForm && (
                            <p className='text-gray-500 text-center py-4'>No saved addresses found.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MyProfile
