import React from "react";

function CheckoutSummary({ cart, totalPrice }) {
  return (
    <div className="w-full lg:w-2/5 bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-3xl font-semibold text-center text-indigo-700 border-b pb-3">
        Order Summary
      </h2>
      <div className="flex flex-col gap-3 mt-4 max-h-[300px] overflow-y-auto">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b py-2"
          >
            <div>
              <p className="font-semibold text-gray-800">{item.name}</p>
              <p className="text-sm text-gray-500">Qty: {item.qty}</p>
            </div>
            <p className="text-lg font-bold text-red-500">
              ₹ {(item.price * item.qty).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-between border-t pt-4 mt-4">
        <p className="font-semibold text-xl">Total:</p>
        <p className="text-2xl font-bold text-red-600">₹ {totalPrice.toFixed(2)}</p>
      </div>

      <p className="text-green-500 font-semibold mt-2">Free Delivery</p>
    </div>
  );
}

export default CheckoutSummary;
