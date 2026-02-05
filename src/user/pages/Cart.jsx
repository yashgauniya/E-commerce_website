import React, { useContext, useState } from "react";
import Layout from "../component/Layout";
import Cart_card from "../component/Cart_card";
import { Mycontext } from "../../context/Cart_context";
import { useNavigate } from "react-router-dom";
import { My_Auth_context } from "../../context/Auth_context";

function Cart() {
  const { cart, totalPrice, clear_cart } = useContext(Mycontext);
  const {isLogin}=useContext(My_Auth_context)
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error'

  // 🛒 Empty Cart State
  if (isLogin===true && cart.length === 0 || isLogin===false && cart.length === 0)
    return (
      <Layout>
        <div className=" bg-gray-100 h-[60vh] mt-20 flex justify-center items-center text-3xl text-red-500 font-semibold">
          No products in your cart 🛒
        </div>
      </Layout>
    )
    

  // 🧾 Simulated Checkout
  const handleCheckout = () => {
        if(isLogin){
          navigate("/checkout")
        }else{
          navigate("/login")
        }
  };

  return (
    <Layout>
      <div className="w-full min-h-screen flex flex-col lg:flex-row gap-6 p-6 bg-gray-100">
        {/* 🧺 Cart Section */}
        <div className="flex flex-col w-full lg:w-3/5 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 border-b pb-3 mb-4">
            Your Basket ({cart.length} Items)
          </h2>
          <div className="flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
            {cart.map((p) => (
              <Cart_card key={p.id} {...p} product={p} />
            ))}
          </div>
        </div>

        {/* 💳 Summary Section */}
        <div className="w-full lg:w-2/5 bg-white rounded-xl shadow-xl p-6 h-fit py-20">
          <h2 className="text-3xl text-center text-indigo-700 font-bold border-b pb-3 mb-4">
            Order Summary
          </h2>
          <div className="flex justify-between text-lg mb-2">
            <p>Subtotal ({cart.length} items)</p>
            <p className="font-semibold">₹{totalPrice.toFixed(2)}</p>
          </div>
          <div className="flex justify-between text-lg border-b pb-3 mb-3">
            <p>Delivery</p>
            <p className="text-green-600 font-semibold">Free</p>
          </div>
          <div className="flex justify-between items-center bg-indigo-50 px-3 py-3 rounded-lg mb-5">
            <h3 className="font-bold text-xl">Total</h3>
            <p className="text-2xl text-red-600 font-bold">
              ₹{totalPrice.toFixed(2)}
            </p>
          </div>
          <button
            onClick={handleCheckout}
            className="w-full bg-indigo-600 text-white text-lg font-semibold rounded-xl py-3 hover:bg-green-600 transition"
          >
            {isLogin ? "Proceed to Checkout" : "Login to Checkout"}
          </button>
        </div>
      </div>

      {/* ✅ Checkout Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-2xl w-[90%] max-w-sm text-center relative">
            <button
              onClick={() => {
                setShowModal(false);
                setStatus(null);
              }}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
            >
              ✖
            </button>

            {status === "loading" ? (
              <>
                <p className="text-indigo-700 text-xl font-semibold mb-3">
                  Processing your order...
                </p>
                <div className="animate-spin border-4 border-indigo-600 border-t-transparent rounded-full w-10 h-10 mx-auto"></div>
              </>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mx-auto w-16 h-16 text-green-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h2 className="text-2xl font-bold text-green-600 mt-3">
                  Order Placed Successfully!
                </h2>
                <p className="text-gray-600 mt-1">
                  Your order has been processed.
                </p>
              </>
            )}

            <button
              onClick={() => {
                setShowModal(false);
                setStatus(null);
              }}
              className="w-full mt-5 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Cart;
