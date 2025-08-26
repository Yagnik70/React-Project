import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext"; 
import { useNavigate } from "react-router-dom";

function CheckoutPage() {
  const { cart, setCart } = useContext(CartContext);
  const [selectedPayment, setSelectedPayment] = useState("cod");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    country: "",
    state: "",
    pincode: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    let newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = "First Name required";
    if (!form.lastName.trim()) newErrors.lastName = "Last Name required";
    if (!form.address.trim()) newErrors.address = "Address required";
    if (!form.country.trim()) newErrors.country = "Country required";
    if (!form.state.trim()) newErrors.state = "State required";
    if (!form.pincode.trim()) newErrors.pincode = "Pin Code required";
    else if (!/^\d{6}$/.test(form.pincode))
      newErrors.pincode = "Invalid Pin Code";
    if (!form.email.trim()) newErrors.email = "Email required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Invalid Email";
    if (!form.phone.trim()) newErrors.phone = "Phone required";
    else if (!/^\d{10}$/.test(form.phone))
      newErrors.phone = "Invalid Phone number";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setCart([]); // Clear the cart
      navigate("/thankyou"); // Redirect to Thank You page
    }
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const gst = subtotal * 0.02;
  const discount = subtotal * 0.1;
  const total = subtotal + gst - discount;

  return (
    <div className="bg-gray-100 min-h-screen py-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 px-4">
        {/* Delivery Form */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-6 border-b pb-2">Delivery Address</h2>
          <form className="space-y-5" onSubmit={handlePlaceOrder}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-medium">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded focus:ring focus:ring-yellow-400"
                />
                {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName}</p>}
              </div>
              <div>
                <label className="font-medium">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded focus:ring focus:ring-yellow-400"
                />
                {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName}</p>}
              </div>
            </div>

            <div>
              <label className="font-medium">Address</label>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded focus:ring focus:ring-yellow-400"
              />
              {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="font-medium">Country</label>
                <input
                  type="text"
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded focus:ring focus:ring-yellow-400"
                />
                {errors.country && <p className="text-red-500 text-sm">{errors.country}</p>}
              </div>
              <div>
                <label className="font-medium">State</label>
                <input
                  type="text"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded focus:ring focus:ring-yellow-400"
                />
                {errors.state && <p className="text-red-500 text-sm">{errors.state}</p>}
              </div>
              <div>
                <label className="font-medium">Pincode</label>
                <input
                  type="text"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded focus:ring focus:ring-yellow-400"
                />
                {errors.pincode && <p className="text-red-500 text-sm">{errors.pincode}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded focus:ring focus:ring-yellow-400"
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
              </div>
              <div>
                <label className="font-medium">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded focus:ring focus:ring-yellow-400"
                />
                {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
              </div>
            </div>

            <h4 className="font-semibold mb-2 text-base">Select Payment Method</h4>
            <div className="space-y-4">
              {/* COD */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={selectedPayment === "cod"}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  className="accent-black"
                />
                Cash on Delivery
              </label>
              {/* UPI */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={selectedPayment === "upi"}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  className="accent-black"
                />
                UPI
              </label>
              {/* Card */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={selectedPayment === "card"}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  className="accent-black"
                />
                Card
              </label>
              {/* Net Banking */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="netbanking"
                  checked={selectedPayment === "netbanking"}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  className="accent-black"
                />
                Net Banking
              </label>
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-yellow-400 hover:bg-yellow-500 text-black py-3 rounded font-semibold transition"
            >
              Place Your Order
            </button>
          </form>
        </div>

        <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md sticky top-20 h-fit">
          <h3 className="text-lg font-semibold mb-4 border-b pb-2">Order Summary</h3>
          {cart.length === 0 ? (
            <p className="text-gray-500 text-sm">Your cart is empty.</p>
          ) : (
            <div className="space-y-2">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.title} x {item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                  
                </div>
                
              ))}
              <div className="border-t pt-2 font-bold flex justify-between">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
