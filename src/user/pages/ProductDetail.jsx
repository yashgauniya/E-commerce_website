import React, { useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "../../context/Product_context";
import Layout from "../component/Layout";
import { Mycontext } from "../../context/Cart_context";
import { ArrowLeft } from "lucide-react"; // 🔙 icon for back button

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useContext(ProductContext);
  const { add_to_cart } = useContext(Mycontext);

  useEffect(()=>{
       window.scrollTo(0,0)
  },[])

  // 🧠 Find the clicked product
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <Layout>
        <div className="text-center py-20 text-2xl text-gray-500">
          Product not found.
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto py-10  ">
        {/* 🔙 Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-700 hover:text-green-600 mb-6 transition"
        >
          <ArrowLeft size={20} />
          <span className="text-lg font-semibold">Back to Products</span>
        </button>

        {/* 🧾 Product details */}
        <div className="flex gap-8 ml-40 mt-7">
          {/* 🖼️ Product Image */}
          <div className="border border-gray-500/30 max-w-100 bg-yellow-100 rounded overflow-hidden">
                        <img src={product.image} alt="Selected product" className="w-full h-full object-cover" />
           </div>

          {/* website product info */}
          <div className="text-sm w-full  py-10 px-10">
                    <h1 className="text-3xl font-medium">{product.name}</h1>

                    <div className="mt-6">
                        <p className="text-gray-500/70 line-through">MRP: ${product.price}</p>
                        <p className="text-2xl font-medium">MRP: ${product.price - (product.price * 20) / 100}</p>
                        <span className="text-gray-500/70">(inclusive of all taxes)</span>
                    </div>

                    <p className="text-base font-medium mt-6">About Product</p>
                    <ul>
                     <p className="text-balance">{product.description}</p>
                    </ul>

                    <div className="flex items-center mt-10 gap-4 text-base">
                        <button onClick={() => add_to_cart(product)} className="w-1/2  py-3.5 cursor-pointer font-medium bg-indigo-500 text-white hover:bg-indigo-600 transition" >
                            Add to Cart
                        </button>
                       
                    </div>
          </div>


        </div>
      </div>
    </Layout>
  );
}

export default ProductDetail;
