import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { RxHamburgerMenu } from "react-icons/rx";
import { MdOutlineClose } from "react-icons/md";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { MdOutlineHome } from "react-icons/md";
import { TbCategoryPlus } from "react-icons/tb";
import { IoMdContact } from "react-icons/io";
import { RiContactsBook3Line } from "react-icons/ri";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { FiUserCheck } from "react-icons/fi";
import { MdLogin } from "react-icons/md";
import { BsHandbag } from "react-icons/bs";
import { Mycontext } from '../../context/Cart_context';
import { My_Auth_context } from '../../context/Auth_context';
import firebaseAppConfig from "../../util/firebase.util";
import {getAuth, onAuthStateChanged} from "firebase/auth";
const auth=getAuth(firebaseAppConfig);


function Layout({children}) {
   
  //menu data
   const menu=[
    {id:1,name:"Home",link:"/",logo:<MdOutlineHome />},
    {id:2,name:"Products",link:"/products",logo:<MdOutlineVerifiedUser />},
    {id:3,name:"Categories",link:"/categories",logo:<TbCategoryPlus />},
    {id:4,name:"Contact_us",link:"/contact_us",logo:<RiContactsBook3Line />},
    {id:5,name:"Cart",link:"/cart",logo:<HiOutlineShoppingBag />},
    {id:6,name:"Signup",link:"/signup",logo:<FiUserCheck />},
    {id:7,name:"Login",link:"/login",logo:<IoMdContact />}
  ]

  // navbar 
const {totalQty}=useContext(Mycontext)
const {userdata,isLogin}=useContext(My_Auth_context)

 
// sidebar states and function
const[ is_sidebar_open, set_is_sidebar_open]=useState(true);
const toggleSidebar=()=>{
  set_is_sidebar_open(!is_sidebar_open);
}


  return (
    <div>
 
      <nav className='w-full flex justify-between items-center py-3 bg-linear-to-r from-indigo-800 to-blue-900 text-lg font-small text-white tracking-tight '>
      
        {/* logo */}
        <div className=' bg-linear-to-r from-red-500 to-yellow-500 w-32 h-8 sm:w-40 sm:h-10 ml-10 px-2 '>
          <img src="/images/logo.png" alt="" className='object-fit w-full h-full  ' />
        </div>

        <>
        {/* nav-links */}
        <div className='hidden lg:block mr-10  justify-center items-center '>
          <Link className=" px-5 py-1 text-white hover:bg-red-500 transition duration-400 ease-in-out " to="/">Home</Link>
          <Link className=" px-5 py-1 text-white hover:bg-red-500 transition duration-400 ease-in-out " to="/products">Products</Link>
          <Link className=" px-5 py-1 text-white hover:bg-red-500 transition duration-400 ease-in-out " to="/categories">Categories</Link>
          <Link className=" px-5 py-1 text-white hover:bg-red-500 transition duration-400 ease-in-out " to="/contact_us">Contact_us</Link>
        </div>

        {!isLogin?<div className='  flex  mr-10 gap-1 justify-center items-center'>
        <Link className="relative hover:bg-red-500 transition duration-400 ease-in-out   px-3 py-1 text-white flex items-center justify-center pt-1 gap-1 " to="/cart">
          <span className='absolute  top-0 left-0 bg-green-500 size-4 text-black text-sm rounded-full flex items-center justify-center'>{totalQty}</span><BsHandbag />Cart
        </Link>
        <Link className="hover:bg-red-500 transition duration-400 ease-in-out  px-3 py-1 hover:text-white flex items-center justify-center pt-1 gap-1" to="/signup"><IoMdContact />Signup</Link>
        <Link className="hover:bg-red-500 transition duration-400 ease-in-out  px-3 py-1 hover:text-white flex items-center justify-center pt-1 gap-1" to="/login"><MdLogin />Login</Link>
      </div>
        :
        <div className='  flex  mr-10 gap-1 justify-center items-center'>
        <Link className="relative hover:bg-red-500 transition duration-400 ease-in-out   px-3 py-1 text-white flex items-center justify-center pt-1 gap-1 " to="/cart">
            <span className='absolute  top-0 left-0 bg-green-500 size-4 text-black text-sm rounded-full flex items-center justify-center'>{totalQty}</span><BsHandbag />Cart
        </Link>
        <Link className=" transition duration-400 ease-in-out  px-3 py-1 rounded-full hover:text-white flex items-center justify-center pt-1 gap-1" to="/profile">
        <div className='text-red-500 bg-red-100 size-10 rounded-full text-center flex justify-center font-semibold'>
          <img src={userdata?.photo} alt="" className='h-full w-full rounded-full ' />
        </div>
        </Link>
      
        
      
      </div>}
      </>

         <div className='text-2xl mr-10 lg:hidden'>
        <RxHamburgerMenu onClick={toggleSidebar} />
       </div>

      </nav>
      
      {/* sidebar */}
      <aside>
           <div className={ `flex flex-col gap-10  fixed top-0 right-0 h-screen ${is_sidebar_open? "translate-x-60":"translate-x-0"} w-60 bg-yellow-100 z-10 transition duration-700`} >
               {/* close-button */}
               <div className='flex justify-end pr-2  '>
                 <button className='hover:bg-red-500 hover:rotate-180 hover:text-white transition duration-300 text-gray-900 p-1 rounded-sm text-2xl' onClick={toggleSidebar}><MdOutlineClose /></button>
               </div>

               {/*side menu */}
               <div >
                 <ul className='  flex  flex-col  '>
                   {menu.map((item)=>{
                    return(
                     <li className='hover:bg-red-500  transition duration-400 ease-in-out border-b flex pl-15 hover:text-white hover:font-semibold  w-[99%]  mx-auto py-5 text-center'>
                      
                        <Link key={item.id} to={item.link} className='flex items-center gap-4'> <p className='text-[24px]'>{item.logo}</p>{item.name}</Link>
                       
                     </li>
                   )
                  })}
                 </ul>
                 
               </div> 
           </div>
      </aside>

        <div className='pt-0 scroll-smooth'>
          {children}
        </div>

        {/* footer */}
         <footer>
        <div className='h-screen w-full bg-gray-300 mt-20 flex flex-col justify-between gap-5'>
             {/* footer-links */}
            <div className='grid grid-cols-1 gap-10  sm:grid-cols-3  pt-18 px-10'>
                  <div className=''>
                    <h1 className='text-[18px] font-semibold tracking-tight pb-3'>Company</h1>
                     <ul className='flex flex-col gap-2 text-[14px]'>
                        <li className='hover:underline hover:text-red-500 transition duration-300 hover:font-semibold '>About Us</li>
                        <li className='hover:underline hover:text-red-500 transition duration-300 hover:font-semibold '>Size Chart</li>
                        <li className='hover:underline hover:text-red-500 transition duration-300 hover:font-semibold '>Careers</li>
                        <li className='hover:underline hover:text-red-500 transition duration-300 hover:font-semibold '>Blog</li>
                        <li className='hover:underline hover:text-red-500 transition duration-300 hover:font-semibold '>My Returns</li>
                        <li className='hover:underline hover:text-red-500 transition duration-300 hover:font-semibold '>CAP</li>
                     </ul> 
                  </div>

                  <div>
                    <h1 className='text-[18px] font-semibold tracking-tight pb-3'>Policies</h1>
                     <ul className='flex flex-col gap-2 text-[14px]'>
                        <li className='hover:text-red-500 transition duration-300 hover:font-semibold hover:underline'>Privacy Policy</li>
                        <li className='hover:text-red-500 transition duration-300 hover:font-semibold hover:underline'>Shipping & Returns</li>
                        <li className='hover:text-red-500 transition duration-300 hover:font-semibold hover:underline'>Payments & Orders</li>
                        <li className='hover:text-red-500 transition duration-300 hover:font-semibold hover:underline'>Contact Us</li>
                        <li className='hover:text-red-500 transition duration-300 hover:font-semibold hover:underline'>Terms & Conditions</li>
                        <li className='hover:text-red-500 transition duration-300 hover:font-semibold hover:underline'>CAP</li>
                     </ul>
                  </div>

                  <div>
                    <h1 className='text-[18px] font-semibold tracking-tight pb-3'>Get in touch</h1>
                     <ul className='flex flex-col gap-2 text-[14px]'>
                        <li className='hover:text-red-500 transition duration-300 hover:font-semibold hover:underline'>080 6863 7676</li>
                        <li className='hover:text-red-500 transition duration-300 hover:font-semibold hover:underline'>customerservice@uptowniee102.com</li>
                        
                     </ul>
                  </div>
            </div>
            
            {/* subscribe */}
            <div className='flex justify-center'>
              <input type="text" placeholder='Enter your email' className='w-7/12 border py-3 px-4' />
              <button className='bg-black text-white px-7 hover:bg-green-500'>Subscribe</button>
            </div>


           {/* footer img */}
            <div className='hidden sm:flex justify-center pb-10'>
              <img src="/footer/logo.png" alt="" />
            </div>
        </div>
         </footer>

    </div>
  )
}

export default Layout
