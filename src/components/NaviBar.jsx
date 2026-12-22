import React, { useState } from 'react'
import FJ from '../images/FJ.png'
import { NavLink, Link} from 'react-router-dom' 
 

const NaviBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // consistent styling across mobile and desktop
  const activeStyle = ({ isActive }) => 
    isActive 
      ? ' text-orange-600 font-medium text-base  text-center rounded-md cursor-pointer transition duration-300 ease-in-out'
      : ' border border-white font-semibold text-lg lg:text-base hover:text-lg text-center rounded-md cursor-pointer transition duration-300 ease-in-out';
  
  return (
    <nav className="fixed top-0 left-0 w-full shadow-xl bg-white z-50 mb-20 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex  lg:h-17 md:h-20 h-18 items-center">
          
          {/* Logo Section */}
          <div className="flex items-center justify-center space-x-2">
           {/*} <Link to="/">
              <img className="pointer-events-none select-none w-8 sm:w-12 md:w-16 lg:w-8 h-8 sm:w-12 md:h-10 lg:h-10
               object-contain" src={FJ} alt="Find Job Logo" />
            </Link> */}

            <Link to="/" className=" font-bold lg:text-2xl md:text-3xl text-2xl tracking-tight">
              FindJob
            </Link>
          </div>

          {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center ml-80 space-x-8">
            <NavLink to="/" className={activeStyle}>Home</NavLink>
            <NavLink to="/addjob" className={activeStyle}>Add Job</NavLink>
            <NavLink to="/jobpage" className={activeStyle}>Jobs</NavLink>
            <NavLink to="/aboutUs" className={activeStyle}>About Us</NavLink>
            <NavLink to="/contact" className={activeStyle}>Contact</NavLink>
            <div className='ml-10'>
              <NavLink to="/login" className='bg-orange-500 text-white 
                text-xs hover:text-sm font-medium px-4 py-2 lg:px-8 text-center rounded-md shadow-xl hover:shadow-2xl 
                cursor-pointer transition duration-300 ease-in-out ml-50 '>
                  LOGIN
              </NavLink>
          </div>
       </div>
          
         

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden ml-50 md:ml-130">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-orange-500 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="h-8 md:h-12 w-8 md:w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-8 md:h-12 w-8 md:w-12"  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden id=mobile-menu bg-white border-t border-gray-300 shadow-inner">
          <div className="px-4 pt-2 pb-4 space-y-3 flex flex-col cursor-pointer md:text-3xl text-xl 
           ml-4 font-medium">
            <NavLink to="/" className="  mt-4   " onClick={() => setIsOpen(false)}>Home</NavLink>
            <NavLink to="/addjob" className="   " onClick={() => setIsOpen(false)}>Add Job</NavLink>
            <NavLink to="/jobpage" className="   " onClick={() => setIsOpen(false)}>Jobs</NavLink>
            <NavLink to="/aboutUs" className="   " onClick={() => setIsOpen(false)}>About Us</NavLink>
            <NavLink to="/contact" className="   " onClick={() => setIsOpen(false)}>Contact</NavLink>
            <NavLink to="/login" className="text-orange-500  "
              onClick={() => setIsOpen(false)}>Log In
            </NavLink>          
          </div>
        </div>
      )}
    </nav>
  )
}

export default NaviBar
