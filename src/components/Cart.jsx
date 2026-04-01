import React from "react";
import { toast } from "react-toastify";

const Cart = ({ carts, setCarts }) => {

  const total = carts.reduce((sum, item) => sum + item.price, 0);

  // Checkout Handler
  const handlePayment = () => {
    setCarts([]);
    toast.success("Payment successful!")
  };

  // Delete Item Handler
  const handleDelete = (id) => {
    const filteredArry = carts.filter(item => item.id !== id);
    setCarts(filteredArry);
    toast.error("Item remove success")
  };

  return (
    <div className="container mx-auto mt-10 p-8 bg-[#f5f6f8] rounded-2xl">

      {/* Title */}
      <h1 className="text-xl font-semibold text-gray-800 mb-6">
        Your Cart
      </h1>

      {/* Empty Cart */}
      {carts.length === 0 ? (
        <div className="text-center py-16">
          <h2 className="text-xl font-semibold text-gray-700">
            Your Cart is Empty
          </h2>
          <p className="text-gray-500 mt-2">
            Add some products to get started
          </p>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div className="space-y-4">
            {carts.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-[#eef0f3] p-5 rounded-xl"
              >
                {/* Left Side */}
                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-7 h-7 object-contain"
                    />
                  </div>

                  <div>
                    <h2 className="font-medium text-gray-800">
                      {item.name}
                    </h2>

                    <p className="text-sm text-gray-500">
                      ${item.price}
                    </p>
                  </div>

                </div>

                {/* Remove Button */}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-pink-500 text-sm font-medium hover:text-pink-600"
                >
                  Remove
                </button>

              </div>
            ))}
          </div>

          {/* Total */}
          <div className="flex justify-between items-center mt-6">
            <p className="text-sm text-gray-500">
              Total:
            </p>

            <h2 className="text-lg font-semibold text-gray-800">
              ${total}
            </h2>
          </div>

          {/* Checkout Button */}
          <button
            onClick={handlePayment}
            className="w-full mt-6 py-3 rounded-full text-white font-medium 
            bg-linear-to-r from-purple-600 via-purple-500 to-pink-500 
            hover:opacity-90 transition-all duration-300"
          >
            Proceed To Checkout
          </button>
        </>
      )}

    </div>
  );
};

export default Cart;