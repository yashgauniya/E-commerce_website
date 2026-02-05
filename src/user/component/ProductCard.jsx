import React, { useContext } from 'react'
import { Mycontext } from '../../context/Cart_context'

function ProductCard({name,price,description,image,product,onClick}) {

 const{add_to_cart }=useContext(Mycontext)

   function handlecart(){
    console.log(`product is:${product}`)
    console.log(`cart item is:${cart_item}`)
    set_cart_item([...cart_item,product])
   }

  return (
    <div className='max-w-76 lg:w-76 pl-3 '>
       <div className='w-full '>
        <img src={image} alt="" className=' w-full h-full object-fit ' onClick={onClick} />
       </div>

       <div className=' pl-4 flex flex-col text-left pt-5 gap-1 '>
        <h1 className='text-xl text-gray-800 font-semibold '>{name}</h1>
        <div className='flex gap-3 items-baseline'>
            <p className='text-xl tracking-tight text-red-500 font-semibold'> save 20%  ₹ {price-(price *20)/100}
            </p>
            <p><del>₹ {price}</del></p>
            </div>
        
        <button className='bg-green-500 hover:bg-green-600 text-white p-1 rounded-lg text-xl w-[80%] cursor-pointer' onClick={()=>add_to_cart(product) }>Add to Cart</button>
       </div>
    </div>
  )
}

export default ProductCard



