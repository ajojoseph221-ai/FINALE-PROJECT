import React from 'react'
import logo from '../assets/logo.png'
import search_icon from '../assets/search_icon.png'
import profile_icon from '../assets/profile_icon.png'
import cart_icon from '../assets/cart_icon.png'
import menu_icon from '../assets/menu_icon.png'
import dropdown_icon from '../assets/dropdown_icon.png'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {
  const [visible, setVisible] = React.useState(false);
  const { setShowSearch, getCartCount, navigate, token, setToken, setCartItems } = React.useContext(ShopContext);

  const logout = () => {
    navigate('/login')
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
  }
  return (
    <div className='flex items-center justify-between py-5 font-medium'>

      <Link to="/"><img src={logo} className='w-40 h-28' alt="" /></Link>

      <ul className='hidden sm:flex gap-5 text-sm text-grey-700 cursor-pointer'>
        <NavLink to="/">
          <p>HOME</p>
          <hr className='w-4/4 border-none h-[1.5px] items-center gap-1 bg-gray-700 hidden' />
        </NavLink>
        <NavLink to="/collection">
          <p>COLLECTION</p>
          <hr className='w-4/4 border-none h-[1.5px] items-center gap-1 bg-gray-700 hidden' />
        </NavLink>
        <NavLink to="/about"><p>ABOUT</p>
          <hr className='w-4/4 border-none h-[1.5px] items-center gap-1 bg-gray-700 hidden' />
        </NavLink>
        <NavLink to="/contact"><p>CONTACT</p>
          <hr className='w-4/4 border-none h-[1.5px] items-center gap-1 bg-gray-700 hidden' />
        </NavLink>
      </ul>
      <div className='flex items-center gap-6'>
        <img onClick={() => setShowSearch(true)} src={search_icon} className='w-5 cursor-pointer' alt="" />

        <div className='group relative'>

          <img onClick={() => !token ? navigate('/login') : null} src={profile_icon} className='w-5 cursor-pointer' alt="" />
          {/* Dropdown menu only visible when logged in */}
          {token &&
            <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4 z-50'>
              <div className='flex flex-col gap-2 w-36 py-3 px-5  bg-slate-100 text-gray-500 rounded'>
                <p onClick={() => navigate('/my-profile')} className='cursor-pointer hover:text-black'>My Profile</p>
                <p onClick={() => navigate('/orders')} className='cursor-pointer hover:text-black'>My Orders</p>
                <p onClick={logout} className='cursor-pointer hover:text-black'>Logout</p>
              </div>
            </div>
          }

        </div>
        <Link to='/cart' className='relative'>
          <img src={cart_icon} className='w-5 min-w-5' alt="" />
          <p className='absolute -right-1.25 -bottom-1.25 w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
        </Link>
        <img onClick={() => setVisible(true)} src={menu_icon} className='w-5 cursor-pointer sm:hidden' alt="" />
      </div>
      {/* Mobile Menu */}
      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'} `}>
        <div className='flex flex-col text-grey-600'>
          <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
            <img src={dropdown_icon} className='h-4 rotate-90' alt="" />
            <p>Back</p>
          </div>
          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/'>HOME</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/collection'>COLLECTION</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/about'>ABOUT</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/contact'>CONTACT</NavLink>
        </div>
      </div>
    </div>
  )
}

export default Navbar
