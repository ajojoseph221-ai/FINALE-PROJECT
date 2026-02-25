import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { backendUrl } from '../config.js'

const Dashboard = ({ token }) => {
    const [dashboardData, setDashboardData] = useState({
        users: 0,
        products: 0,
        orders: 0,
        totalRevenue: 0,
        lastMonthRevenue: 0
    })

    // Add Admin Form State
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')



    const fetchDashboardData = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/user/admin/dashboard', { headers: { token } })
            if (response.data.success) {
                setDashboardData(response.data)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const onAddAdminSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post(backendUrl + '/api/user/admin/register',
                { name, email, password },
                { headers: { token } }
            )
            if (response.data.success) {
                toast.success(response.data.message)
                setName('')
                setEmail('')
                setPassword('')
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(() => {
        fetchDashboardData()
    }, [token])

    return (
        <div className='w-full'>
            <h1 className='text-2xl font-bold mb-4'>Dashboard</h1>

            {/* Analytics Cards */}
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8'>
                <div className='bg-white p-4 rounded shadow border border-gray-200'>
                    <p className='text-gray-500 text-sm'>Total Users</p>
                    <p className='text-2xl font-semibold'>{dashboardData.users}</p>
                </div>
                <div className='bg-white p-4 rounded shadow border border-gray-200'>
                    <p className='text-gray-500 text-sm'>Total Products</p>
                    <p className='text-2xl font-semibold'>{dashboardData.products}</p>
                </div>
                <div className='bg-white p-4 rounded shadow border border-gray-200'>
                    <p className='text-gray-500 text-sm'>Total Orders</p>
                    <p className='text-2xl font-semibold'>{dashboardData.orders}</p>
                </div>
                <div className='bg-white p-4 rounded shadow border border-gray-200'>
                    <p className='text-gray-500 text-sm'>Total Revenue</p>
                    <p className='text-2xl font-semibold'>₹{dashboardData.totalRevenue}</p>
                    <p className='text-xs text-green-500 font-medium'>+₹{dashboardData.lastMonthRevenue} last month</p>
                </div>
            </div>

            {/* Add Admin Section */}
            <div className='bg-white p-6 rounded shadow border border-gray-200 max-w-md'>
                <h2 className='text-xl font-bold mb-4'>Add New Admin</h2>
                <form onSubmit={onAddAdminSubmit} className='flex flex-col gap-4'>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>Name</label>
                        <input
                            onChange={(e) => setName(e.target.value)}
                            value={name}
                            className='w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-black'
                            type="text"
                            placeholder='Admin Name'
                            required
                        />
                    </div>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            className='w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-black'
                            type="email"
                            placeholder='admin@example.com'
                            required
                        />
                    </div>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>Password</label>
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            className='w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-black'
                            type="password"
                            placeholder='Password'
                            required
                        />
                    </div>
                    <button type="submit" className='w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition-colors'>
                        Add Admin
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Dashboard
