import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { CiCircleRemove } from "react-icons/ci";
import { IoMdAdd } from "react-icons/io";
import { RiSubtractFill } from "react-icons/ri";
import { Link } from "react-router-dom";

function CartItem() {
  const { cart, increaseQty, decreaseQty, removeItem } =
    useContext(CartContext);

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const gstRate = 0.02; // gst 2 %
  const discountRate = 0.1; // discount 10 %

  const gstAmount = subtotal * gstRate;
  const discountAmount = subtotal * discountRate;

  const finalTotal = subtotal + gstAmount - discountAmount;

  return (
    <div className="p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold mb-6 text-gray-800 text-center md:text-left">
        Shopping Cart
      </h2>
    

      {cart.length === 0 ? (
        <p className="text-gray-500 text-center">Add Products     <Link
        to="/shop"
        className=" gap-2 bg-gray-900 text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-colors duration-300 font-medium"
      >
        Back to Shop
      </Link></p> 
      ) : (
        <>
          <div className="block md:hidden space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-4 flex flex-col gap-3 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      ₹{item.price.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Quantity</span>
                  <div className="flex items-center gap-2">
                    <button
                      className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                      onClick={() => decreaseQty(item.id)}
                    >
                      <RiSubtractFill />
                    </button>
                    <span className="px-2 text-gray-700 font-medium">
                      {item.quantity}
                    </span>
                    <button
                      className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                      onClick={() => increaseQty(item.id)}
                    >
                      <IoMdAdd />
                    </button>
                  </div>
                </div>

                <div className="flex justify-between text-gray-700 font-medium">
                  <span>Total</span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>

                <button
                  className="text-red-500 flex items-center gap-1 hover:text-red-600 mt-2"
                  onClick={() => removeItem(item.id)}
                >
                  <CiCircleRemove className="text-xl" /> Remove
                </button>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border border-gray-200 rounded-lg text-base">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Quantity</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Remove</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td className="py-3 px-4 flex items-center gap-4">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                      <span className="font-medium text-gray-700">
                        {item.title}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      ₹{item.price.toFixed(2)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                          onClick={() => decreaseQty(item.id)}
                        >
                          <RiSubtractFill />
                        </button>
                        <span className="px-2 text-gray-700 font-medium">
                          {item.quantity}
                        </span>
                        <button
                          className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                          onClick={() => increaseQty(item.id)}
                        >
                          <IoMdAdd />
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-gray-800">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </td>
                    <td
                      className="py-3 px-4 text-red-500 cursor-pointer text-2xl hover:text-red-600 transition"
                      onClick={() => removeItem(item.id)}
                    >
                      <CiCircleRemove />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <div className="mt-6 md:mt-8 w-full md:w-1/2 lg:w-1/3 ml-auto p-4 md:p-6 border border-gray-200 rounded-lg shadow-sm bg-white">
        <h3 className="font-bold text-base md:text-lg mb-4 text-gray-800">
          Cart Totals
        </h3>

        <div className="flex justify-between mb-2 text-gray-600 text-sm md:text-base">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-2 text-gray-600 text-sm md:text-base">
          <span>GST (2%)</span>
          <span>₹{gstAmount.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-2 text-gray-600 text-sm md:text-base">
          <span>Discount (10%)</span>
          <span>- ₹{discountAmount.toFixed(2)}</span>
        </div>

        <div className="flex justify-between font-bold text-gray-800 text-base md:text-lg mb-4 border-t pt-2">
          <span>Total</span>
          <span>₹{finalTotal.toFixed(2)}</span>
        </div>

        <button className="bg-[#3B5D50] text-white px-6 py-3 rounded-lg hover:bg-green-800 transition">
          <Link to="/checkout">Proceed To Checkout</Link>
        </button>
      </div>
    </div>
  );
}

export default CartItem;
