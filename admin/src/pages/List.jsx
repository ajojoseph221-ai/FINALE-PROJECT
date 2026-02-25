import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { backendUrl, currency } from '../config.js'

const List = ({ token }) => {

    const [list, setList] = useState([])


    const fetchList = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/product/list')
            if (response.data.success) {
                setList(response.data.products)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    // Function to remove a product
    const removeProduct = async (id) => {
        try {
            // Show a confirmation dialog to the admin
            const shouldRemove = window.confirm("Are you sure you want to remove this product?");

            // If the admin clicks "OK" (Yes), proceed with deletion
            if (shouldRemove) {
                // Call the backend API to remove the product from the database
                const response = await axios.post(backendUrl + '/api/product/remove', { id }, { headers: { token } })

                if (response.data.success) {
                    // If deletion is successful, show a success message
                    toast.success(response.data.message)
                    // Refresh the product list to show updated data
                    await fetchList();
                } else {
                    // If backend returns an error, show it
                    toast.error(response.data.message)
                }
            }
            // If the admin clicks "Cancel" (No), do nothing (product remains)

        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    useEffect(() => {
        fetchList()
    }, [])

    return (
        <>
            <p className='mb-2'>All Products List</p>
            <div className='flex flex-col gap-2'>

                {/* List Table Title */}
                <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
                    <b>Image</b>
                    <b>Name</b>
                    <b>Category</b>
                    <b>Price</b>
                    <b className='text-center'>Action</b>
                </div>

                {/* Product List */}
                {list.map((item, index) => (
                    <div className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm' key={index}>
                        <img className='w-12' src={item.image[0]} alt="" />
                        <p>{item.name}</p>
                        <p>{item.category}</p>
                        <p>{currency}{item.price}</p>
                        <p onClick={() => removeProduct(item._id)} className='text-right md:text-center cursor-pointer text-lg'>X</p>
                    </div>
                ))}

            </div>
        </>
    )
}

export default List
