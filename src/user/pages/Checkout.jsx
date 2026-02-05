import React, { useContext, useState } from "react";
import Layout from "../component/Layout";
import { Mycontext } from "../../context/Cart_context";
import { My_Auth_context } from "../../context/Auth_context";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, totalPrice, clear_cart } = useContext(Mycontext);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [status, setStatus] = useState(null);
  const {isLogin}=useContext(My_Auth_context)
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const placeOrder = () => {
    if (!form.name || !form.email || !form.phone || !form.address)
      return alert("Please fill all fields!");
    setStatus("loading");
    setTimeout(() => {
      setStatus("done");
      clear_cart();
    }, 2000);
  };

   if ( isLogin===false )
    return (
      <Layout>
        <div className=" h-[60vh] flex flex-col gap-10 justify-center items-center text-2xl text-gray-600">
          <h1 className="text-4xl font-semibold tracking-tight">Please Login for Checkout</h1>
          <button className="bg-indigo-600 text-white py-2 w-80 hover:bg-indigo-700 rounded-lg transition" onClick={()=>navigate("/login")}>Login</button>
        </div>
        
      </Layout>
        
    );

  // if ( isLogin===true && cart.length === 0 )
  //   return (
  //     <Layout>
  //       <div className="h-[60vh] flex justify-center items-center text-2xl text-gray-600">
  //         🛒 No items for checkout
  //       </div>
  //     </Layout>
  //   );

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row gap-8 p-6 bg-gray-100 min-h-screen">
        {/* Left: Form */}
        <div className="w-full lg:w-3/5 bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-indigo-700 border-b pb-3 mb-4">Delivery Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {["name", "email", "phone"].map((f) => (
              <input
                key={f}
                name={f}
                value={form[f]}
                onChange={handleChange}
                placeholder={f[0].toUpperCase() + f.slice(1)}
                className="border p-3 rounded-lg"
              />
            ))}
          </div>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Full Address"
            rows={3}
            className="border p-3 rounded-lg w-full mt-3"
          ></textarea>
          <button
            onClick={placeOrder}
            className="w-full bg-indigo-600 text-white text-lg py-3 mt-5 rounded-xl hover:bg-green-600 transition"
          >
            Place Order
          </button>
        </div>

        {/* Right: Summary */}
        <div className="w-full lg:w-2/5 bg-white rounded-2xl shadow-md p-6 text-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/891/891462.png"
            alt="Order Summary"
            className="w-20 mx-auto mb-3"
          />
          <h2 className="text-2xl font-bold text-indigo-700 border-b pb-3">Order Summary</h2>
          <div className="mt-3 max-h-[250px] overflow-y-auto">
            {cart.map((i) => (
              <div key={i.id} className="flex justify-between border-b py-2 text-sm">
                <p className="font-semibold">{i.name} × {i.qty}</p>
                <p className="font-bold text-red-500">₹{(i.price * i.qty).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-between border-t pt-3 mt-3 text-lg font-semibold">
            <p>Total:</p>
            <p className="text-red-600">₹{totalPrice.toFixed(2)}</p>
          </div>
          <p className="text-green-600 mt-1 font-medium">Free Delivery</p>
        </div>
      </div>

      {/* Modal */}
      {status && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-2xl w-[85%] max-w-sm text-center">
            {status === "loading" ? (
              <>
                <p className="text-indigo-600 text-xl font-semibold mb-2">Processing Order...</p>
                <div className="animate-spin border-4 border-indigo-600 border-t-transparent rounded-full w-10 h-10 mx-auto"></div>
              </>
            ) : (
              <>
                <p className="text-green-600 text-2xl font-bold">✅ Order Placed!</p>
                <p className="text-gray-500 mt-1">Your order is being processed.</p>
                <button
                  onClick={() =>{ setStatus(null); return (
                    navigate("/")
                  )}}
                  className="mt-4 bg-gray-200 px-5 py-2 rounded-lg hover:bg-gray-300"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Checkout;
