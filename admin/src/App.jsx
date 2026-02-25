
import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { Routes, Route } from 'react-router-dom'
import Add from './pages/Add'
import Dashboard from './pages/Dashboard'
import List from './pages/List'
import Orders from './pages/Orders'
import Users from './pages/Users'
import Feedback from './pages/Feedback'
import Login from './components/Login'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import TransitionWrapper from './components/TransitionWrapper';

const App = () => {

  const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : '');

  useEffect(() => {
    localStorage.setItem('token', token)
  }, [token])

  return (
    <div className='bg-gray-50 min-h-screen'>
      <ToastContainer />
      {token === ""
        ? <Login setToken={setToken} />
        : <>
          <Navbar setToken={setToken} />
          <hr />
          <div className='flex w-full'>
            <Sidebar />
            <div className='w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-gray-600 text-base'>
              <Routes>
                <Route path='/' element={<TransitionWrapper><Dashboard token={token} /></TransitionWrapper>} />
                <Route path='/add' element={<TransitionWrapper><Add token={token} /></TransitionWrapper>} />
                <Route path='/list' element={<TransitionWrapper><List token={token} /></TransitionWrapper>} />
                <Route path='/orders' element={<TransitionWrapper><Orders token={token} /></TransitionWrapper>} />
                <Route path='/users' element={<TransitionWrapper><Users token={token} /></TransitionWrapper>} />
                <Route path='/suggestions' element={<TransitionWrapper><Feedback token={token} type="Suggestion" /></TransitionWrapper>} />
                <Route path='/comments' element={<TransitionWrapper><Feedback token={token} type="Comment" /></TransitionWrapper>} />
                <Route path='/complaints' element={<TransitionWrapper><Feedback token={token} type="Complaint" /></TransitionWrapper>} />
              </Routes>
            </div>
          </div>
        </>
      }
    </div>
  )
}

export default App
