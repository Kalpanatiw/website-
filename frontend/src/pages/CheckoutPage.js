import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { orderAPI } from '../utils/api';
import { toast } from 'react-toastify';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    shippingAddress: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zipcode: user?.address?.zipcode || '',
      country: user?.address?.country || '',
    },
    billingAddress: {
      name: user?.name || '',
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zipcode: user?.address?.zipcode || '',
      country: user?.address?.country || '',
    },
    paymentMethod: 'credit-card',
  });

  const handleChange = (e, section) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await orderAPI.create(formData);
      toast.success('Order created successfully!');
      await clearCart();
      navigate(`/order-confirmation/${response.data.data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-purple-50 flex justify-center items-center">
        <div className="text-center space-y-4">
          <div className="text-6xl">🛒</div>
          <p className="text-xl text-gray-600">Looks like your cart is empty!</p>
          <button
            onClick={() => navigate('/cart')}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-bold hover:shadow-lg transform hover:scale-105 transition"
          >
            ← Back to Cart
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50 to-pink-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-black mb-12 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent drop-shadow-lg">
          🛍️ Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
            {/* Shipping Address */}
            <div className="bg-white rounded-2xl p-8 shadow-xl border-4 border-gradient">
              <h2 className="text-2xl font-bold mb-6 text-purple-600">📦 Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.shippingAddress.name}
                  onChange={(e) => handleChange(e, 'shippingAddress')}
                  className="col-span-2 border-2 border-purple-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.shippingAddress.email}
                  onChange={(e) => handleChange(e, 'shippingAddress')}
                  className="col-span-2 border-2 border-purple-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.shippingAddress.phone}
                  onChange={(e) => handleChange(e, 'shippingAddress')}
                  className="col-span-2 border-2 border-purple-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
                  required
                />
                <input
                  type="text"
                  name="street"
                  placeholder="Street Address"
                  value={formData.shippingAddress.street}
                  onChange={(e) => handleChange(e, 'shippingAddress')}
                  className="col-span-2 border-2 border-purple-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
                  required
                />
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.shippingAddress.city}
                  onChange={(e) => handleChange(e, 'shippingAddress')}
                  className="border-2 border-purple-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
                  required
                />
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.shippingAddress.state}
                  onChange={(e) => handleChange(e, 'shippingAddress')}
                  className="border-2 border-purple-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
                  required
                />
                <input
                  type="text"
                  name="zipcode"
                  placeholder="Zip Code"
                  value={formData.shippingAddress.zipcode}
                  onChange={(e) => handleChange(e, 'shippingAddress')}
                  className="border-2 border-purple-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
                  required
                />
                <input
                  type="text"
                  name="country"
                  placeholder="Country"
                  value={formData.shippingAddress.country}
                  onChange={(e) => handleChange(e, 'shippingAddress')}
                  className="border-2 border-purple-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
                  required
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl p-8 shadow-xl border-4 border-gradient">
              <h2 className="text-2xl font-bold mb-6 text-purple-600">💳 Payment Method</h2>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    paymentMethod: e.target.value,
                  }))
                }
                className="w-full border-2 border-purple-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition font-semibold"
              >
                <option value="credit-card">💰 Credit Card</option>
                <option value="paypal">🅿️ PayPal</option>
                <option value="debit-card">🏦 Debit Card</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white py-4 rounded-lg hover:shadow-2xl disabled:opacity-50 font-bold text-lg transform hover:scale-105 transition"
            >
              {loading ? '⚡ Processing...' : '✨ Place Order'}
            </button>
          </form>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border-4 border-gradient h-fit sticky top-20">
            <h2 className="text-3xl font-black mb-8 text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
              📋 Order Summary
            </h2>

            <div className="space-y-4 mb-6 border-b-2 border-purple-200 pb-6">
              {items.map((item) => (
                <div key={item._id} className="flex justify-between items-center text-sm bg-gradient-to-r from-purple-50 to-pink-50 p-3 rounded-lg">
                  <span className="text-gray-700">
                    <span className="font-semibold">{item.productId?.name}</span> × {item.quantity}
                  </span>
                  <span className="font-bold text-purple-600">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 mb-6 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span className="font-semibold">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Tax (10%)</span>
                <span className="font-semibold">${(totalPrice * 0.1).toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t-2 border-purple-300 pt-4 flex justify-between items-center text-xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
              <span>Total Amount</span>
              <span>${(totalPrice * 1.1).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
