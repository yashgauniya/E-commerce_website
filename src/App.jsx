import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './user/pages/Home'
import Products from './user/pages/Products'
import Categories from './user/pages/Categories'
import Cart from './user/pages/Cart'
import Login from './user/pages/Login'
import Signup from './user/pages/Signup'
import ContactUs from './user/pages/Contact'
import Demo from './user/pages/Demo'
import Not_found from './user/pages/Not_found'
import Profile from './user/pages/Profile'
import Checkout from './user/pages/Checkout'
import ProductDetail from './user/pages/ProductDetail'
import Forget from './user/pages/Forget'

function App() {
 
  const[cart_item,set_cart_item]=useState([])

  
  return (
    <div>

      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="products" element={<Products  set_cart_item={set_cart_item} cart_item={cart_item}/>}/>
        <Route path="/categories" element={<Categories />}/>
        <Route path="/contact_us" element={<ContactUs/>}/>  
        <Route path="/cart" element={<Cart cart_item={cart_item} />}/>
       
          <Route path="/login" element={<Login />}/>
          <Route path="/forgot-password" element={<Forget />} />
          <Route path="/signup" element={<Signup />}/> 
       
        <Route path="*" element={<Not_found />}/> 
        <Route path="/profile" element={<Profile/>}/> 
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
      
       {/* <Demo/> */}

    </div>
  )
}

export default App
