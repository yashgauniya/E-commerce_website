import React, { useContext } from 'react'
import Layout from '../component/Layout'
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import ProductCard from '../component/ProductCard';
import CategoryCard from '../component/CategoryCard';
import { Link } from 'react-router-dom';
import { Mycontext } from '../../context/Cart_context';
import { ProductContext } from '../../context/Product_context';

function Home() {

  // context-data
  const{add_to_cart}=useContext(Mycontext)
  const{products,transitional_products,online_exclusive_products}=useContext(ProductContext)

  //  UI return
  return (
    <div className='home '>
      <Layout>
          
          {/* slider */}
           <header className='mt-10 w-[95%] mx-auto max-w-screen pb-8 shadow-xl shadow-gray-100 '>
            <div>
              <Swiper
                  modules={[Navigation, Pagination, Scrollbar, A11y]}
                  spaceBetween={50}
                  slidesPerView={1}
                  navigation
                  pagination={{ clickable: true }}
                  scrollbar={{ draggable: true }}
                  onSwiper={(swiper) => console.log(swiper)}
                  onSlideChange={() => console.log('slide change')}
                >
                <SwiperSlide><img src="/slider_images/1.gif" alt="" /></SwiperSlide>
                <SwiperSlide><img src="/slider_images/2.png" alt="" /></SwiperSlide>
                <SwiperSlide><img src="/slider_images/3.png" alt="" /></SwiperSlide>
                <SwiperSlide><img src="/slider_images/5.png" alt="" /></SwiperSlide>
                <SwiperSlide><img src="/slider_images/4.jpeg" alt="" /></SwiperSlide>
                

          </Swiper>
            </div>
           
           </header>
  
            {/* latest-product */}
           <div className=' max-w-screen text-center'>
                <div className=' mb-15 '>
                  <h1 className='text-4xl pt-10 font-bold bg-linear-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent '>Latest Products</h1>
                </div>

                 <div className='grid grid-cols-2 sm:grid-cols-3  lg:grid-cols-4  gap-y-10 px-7 ' >
                  {products.slice(0,4).map((product)=>{
                    return(        
                        <ProductCard key={product.id} name={product.name} price={product.price} description={product.description} image={product.image} product={product}/>
                    )
                  })}
                 </div>
           </div>


           {/* transitional fashion */}
           <div className='max-w-full pb-20  mt-10 '> 
               <div className='pt-10 px-7 text-[35px] tracking-tight font-semibold '>

               <h1 className='text-gray-800 text-center'>Transitional Fashion</h1>
               
                <div className='grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-5 pt-10 '>
                  {transitional_products.map((product)=>{
                    return (
                   
                      <CategoryCard image={product.image}/>
                    
                    )
                  })}
                </div>
               </div>


           </div>

            {/* online-exclusive*/}
              <div className='max-w-full mx-8' > 
               <div className='bg-gradient-to-r from-indigo-300 to-blue-600 pt-10 px-7 pb-20 text-[35px] tracking-tight font-semibold  '>

               <h1 className='text-gray-800 text-center'>Online Exclusive</h1>
               
                <div className='grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-5 pt-10 '>
                  {online_exclusive_products.map((product)=>{
                    return (
                      <CategoryCard image={product.image} />
                    )
                  })}
                </div>
               </div>
           </div>

      </Layout>
    </div>
  )
}

export default Home
