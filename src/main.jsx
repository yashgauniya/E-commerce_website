import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import Cart_context from './context/Cart_context.jsx'
import Product_context from './context/Product_context.jsx'
import Auth_context from './context/Auth_context.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Cart_context>
    <Auth_context>
      <Product_context>
         <App />
      </Product_context>
    </Auth_context>
    </Cart_context>
     
    </BrowserRouter>

  </StrictMode>,
)
