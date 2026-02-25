import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';
import axios from 'axios';
import { toast } from 'react-toastify';

const Product = () => {

  const { productId } = useParams();
  const { products, currency, addToCart, backendUrl, token, getProductsData } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      if (rating === 0) {
        toast.error("Please select a rating");
        return;
      }
      const response = await axios.post(backendUrl + '/api/product/review', { productId, rating, comment }, { headers: { token } });
      if (response.data.success) {
        toast.success(response.data.message);
        setRating(0);
        setComment('');
        await getProductsData();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    })

  }
  useEffect(() => {
    fetchProductData();
    window.scrollTo(0, 0);
  }, [productId, products]);

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* ------------------Product details------------------ */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/* -------------Product Images----------- */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row '>
          <div className='flex sm:flex-col  overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {
              productData.image.map((item, index) => (
                <img onClick={() => setImage(item)} key={index} src={item} alt="" className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer' />
              ))
            }
          </div>
          <div className='w-full sm:w-[80%]'>
            <img className='w-full h-auto' src={image} alt="" />
          </div>
        </div>

        {/* ----------Product Info */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className='w-3.5' />
            <img src={assets.star_icon} alt="" className='w-3.5' />
            <img src={assets.star_icon} alt="" className='w-3.5' />
            <img src={assets.star_icon} alt="" className='w-3.5' />
            <img src={assets.star_dull_icon} alt="" className='w-3.5' />
            <p className='pl-2'>({productData.reviews ? productData.reviews.length : 0})</p>
          </div>
          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
          <button onClick={() => addToCart(productData._id)} className='bg-black text-white px-8 py-3 mt-10 text-sm active:bg-gray-700 '>ADD TO CART</button>
          <hr className='mt-8 sm:w-4/5' />
          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Original Product</p>
            <p>Cash on delivery is available on this product</p>
            <p>Easy return and exchange policy within 7 days</p>

          </div>
        </div >
      </div>
      {/*-------------Description & Reviews-------------*/}
      <div className='mt-20'>
        <div className='flex'>
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews ({productData.reviews ? productData.reviews.length : 0})</p>
        </div>
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
          <p>{productData.description}</p>

          {/* Review List */}
          <div className='flex flex-col gap-4 mt-4'>
            {productData.reviews && productData.reviews.map((review, index) => (
              <div key={index} className='border p-4 rounded'>
                <div className='flex items-center gap-2'>
                  <p className='font-semibold'>{review.userName}</p>
                  <div className='flex text-yellow-500'>
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>{i < review.rating ? '★' : '☆'}</span>
                    ))}
                  </div>
                </div>
                <p className='text-xs text-gray-400'>{new Date(review.date).toLocaleDateString()}</p>
                <p className='mt-2'>{review.comment}</p>
              </div>
            ))}
            {(!productData.reviews || productData.reviews.length === 0) && <p>No reviews yet.</p>}
          </div>

          {/* Review Form */}
          {token && (
            <form onSubmit={onSubmitHandler} className='flex flex-col gap-3 mt-4 w-full sm:w-1/2'>
              <p className='font-medium text-lg'>Write a Review</p>
              <div className='flex gap-1 text-yellow-500 text-2xl'>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} onClick={() => setRating(star)} className='cursor-pointer'>
                    {star <= rating ? '★' : '☆'}
                  </span>
                ))}
              </div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className='w-full border p-2 rounded'
                placeholder='Write your review here...'
                required
              />
              <button type='submit' className='bg-black text-white px-4 py-2 w-fit'>Submit Review</button>
            </form>
          )}
          {!token && <p className='mt-4'>Please login to write a review.</p>}

        </div>

      </div>

      {/* --------- display related products ---------- */}
      <RelatedProducts category={productData.category} subCategory={productData.condition} id={productData._id} />

    </div>
  ) : <div className='opacity-0'></div>
}

export default Product
