import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Login from './pages/Login'
import PlaceOrder from './pages/PlaceOrder'
import Orders from './pages/Orders'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import MyProfile from './pages/MyProfile'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import TransitionWrapper from './components/TransitionWrapper';

const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <ToastContainer />
      <Navbar />
      <SearchBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<TransitionWrapper><Collection /></TransitionWrapper>} />
        <Route path='/about' element={<TransitionWrapper><About /></TransitionWrapper>} />
        <Route path='/contact' element={<TransitionWrapper><Contact /></TransitionWrapper>} />
        <Route path='/product/:productId' element={<TransitionWrapper><Product /></TransitionWrapper>} />
        <Route path='/cart' element={<TransitionWrapper><Cart /></TransitionWrapper>} />
        <Route path='/login' element={<TransitionWrapper><Login /></TransitionWrapper>} />
        <Route path='/place-order' element={<TransitionWrapper><PlaceOrder /></TransitionWrapper>} />
        <Route path='/orders' element={<TransitionWrapper><Orders /></TransitionWrapper>} />
        <Route path='/my-profile' element={<TransitionWrapper><MyProfile /></TransitionWrapper>} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
