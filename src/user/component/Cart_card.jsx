import React, { useContext } from 'react';
import { IoCloseOutline } from "react-icons/io5"; // यह आइकन उपयोग नहीं हो रहा है, पर इंपोर्ट रहने दें
import { Mycontext } from '../../context/Cart_context';
import { FaTrash } from "react-icons/fa6";
function Cart_card({ name, description, price, image, product }) {

    
    const { remove_from_cart, increase_qty, decrease_qty } = useContext(Mycontext);

  
    const itemTotalPrice = (price * product.qty).toFixed(2); 

    return (
      
        <div className="flex flex-col md:flex-row justify-between items-center py-4 border-b">
            
            {/*  (Product Details) */}
            <div className="flex items-center w-full md:w-3/5 mb-3 md:mb-0">
                <img className="size-24 object-cover rounded-lg mr-4" src={image} alt={name} />
                <div>
                    <p className="text-lg font-semibold text-gray-800">{name}</p>
                    <p className="text-sm text-gray-500 line-clamp-1">{description || 'रंग: Standard'}</p> 
                    {/* remove_from_cart*/}
                    <button 
                        className="text-red-500 flex items-center gap-1 hover:text-red-700 text-sm mt-1" 
                        onClick={() => remove_from_cart(product)}>
                        Remove <FaTrash />
                    </button>
                </div>
            </div>

            
           
            <p className="hidden md:block w-1/5 text-center text-gray-900 font-semibold">₹ {price}</p>
            
            {/* (Quantity Control)  */}
            <div className="w-full md:w-1/5 flex justify-center mt-2 md:mt-0">
                <div className='flex items-center border border-gray-300 rounded-md'>
                    {/* Decrease Qty */}
                    <button 
                        className='bg-red-500 text-white text-xl px-2 rounded-l-md transition duration-150 hover:bg-red-600 disabled:opacity-50'
                        onClick={() => decrease_qty(product.id)}
                       
                        disabled={product.qty <= 1}>
                        -
                    </button>
                    
                    {/* Qty  */}
                    <p className='text-lg font-semibold px-3'>{product.qty}</p>
                    
                    {/* Increase Qty  */}
                    <button 
                        className='bg-green-500 text-white text-xl px-2 rounded-r-md transition duration-150 hover:bg-green-600'
                        onClick={() => increase_qty(product.id)}>
                        +
                    </button>
                </div>
            </div>

            {/* (Total Price) -*/}
            <p className="w-full md:w-1/5 text-right font-bold text-lg text-gray-800 mt-2 md:mt-0">
                ₹ {itemTotalPrice}
            </p>
            
           

        </div>
    );
}

export default Cart_card;