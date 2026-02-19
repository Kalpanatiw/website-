import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

const CartPage = () => {
  const navigate = useNavigate();
  const { items, totalPrice, loadCart, updateItem, removeItem } = useCart();

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-12">
          <h1 className="text-4xl font-bold mb-4 text-purple-600">🛒 Shopping Cart</h1>
          <p className="text-xl text-gray-600 mb-8">Your cart is empty</p>
          <button
            onClick={() => navigate('/products')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full hover:shadow-xl transform hover:scale-105 transition font-bold"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-gradient-to-b from-white to-purple-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-gray-100 px-6 py-4 grid grid-cols-4 gap-4 font-semibold">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
            </div>

            {items.map((item) => (
              <div
                key={item._id}
                className="px-6 py-4 grid grid-cols-4 gap-4 border-t items-center"
              >
                <span className="truncate">{item.productId?.name || 'Product'}</span>
                <span>${item.price}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      updateItem(item.productId._id, Math.max(1, item.quantity - 1))
                    }
                    className="px-2 py-1 border rounded"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(item.productId._id, parseInt(e.target.value) || 1)
                    }
                    className="w-10 text-center border rounded py-1"
                  />
                  <button
                    onClick={() => updateItem(item.productId._id, item.quantity + 1)}
                    className="px-2 py-1 border rounded"
                  >
                    +
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                  <button
                    onClick={() => removeItem(item._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Summary */}
        <div className="border rounded-lg p-6 h-fit">
          <h2 className="text-2xl font-bold mb-6">Summary</h2>

          <div className="space-y-4 mb-6 border-b pb-6">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>${(totalPrice * 0.1).toFixed(2)}</span>
            </div>
          </div>

          <div className="flex justify-between text-xl font-bold mb-6">
            <span>Total</span>
            <span>${(totalPrice * 1.1).toFixed(2)}</span>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 mb-4"
          >
            Proceed to Checkout
          </button>

          <button
            onClick={() => navigate('/products')}
            className="w-full border border-green-600 text-green-600 py-2 rounded hover:bg-green-50"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
