import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { orderAPI } from '../utils/api';

const AccountPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await orderAPI.getAll();
      setOrders(response.data.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-pink-50 flex justify-center items-center">
        <div className="text-center space-y-4">
          <div className="text-6xl">🔐</div>
          <p className="text-xl text-gray-600">Please log in to view your account</p>
          <a href="/login" className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-bold hover:shadow-lg transform hover:scale-105 transition">
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50 to-pink-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-black mb-12 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent drop-shadow-lg">
          👤 My Account
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="bg-white rounded-2xl shadow-xl border-4 border-gradient p-8">
            <h2 className="text-2xl font-bold mb-6 text-purple-600">👨‍💼 Profile Information</h2>
            <div className="space-y-5">
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg">
                <label className="text-xs font-bold text-purple-600 uppercase">📝 Name</label>
                <p className="font-bold text-gray-800 text-lg mt-1">{user.name}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg">
                <label className="text-xs font-bold text-purple-600 uppercase">📧 Email</label>
                <p className="font-bold text-gray-800 text-lg mt-1">{user.email}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg">
                <label className="text-xs font-bold text-purple-600 uppercase">📱 Phone</label>
                <p className="font-bold text-gray-800 text-lg mt-1">{user.phone || '❌ Not provided'}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg">
                <label className="text-xs font-bold text-purple-600 uppercase">🏷️ Role</label>
                <p className="font-bold text-gray-800 text-lg mt-1 capitalize">{user.role === 'admin' ? '👑 ' : '👤 '}{user.role}</p>
              </div>
            </div>
          </div>

          {/* Orders Summary */}
          <div className="md:col-span-2">
            <h2 className="text-3xl font-black mb-8 text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
              📦 Recent Orders
            </h2>

            {loading ? (
              <div className="text-center text-gray-600">
                <div className="inline-block">
                  <div className="animate-spin text-4xl">⚙️</div>
                  <p className="mt-3">Loading orders...</p>
                </div>
              </div>
            ) : orders.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-xl border-4 border-gradient p-12 text-center">
                <div className="text-6xl mb-4">📭</div>
                <p className="text-gray-600 text-lg">You haven't placed any orders yet</p>
                <a href="/products" className="inline-block mt-6 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-bold hover:shadow-lg transform hover:scale-105 transition">
                  🛍️ Start Shopping
                </a>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.slice(0, 5).map((order) => (
                  <div key={order._id} className="bg-white rounded-2xl shadow-lg border-4 border-gradient p-6 hover:shadow-2xl transition transform hover:scale-105">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-bold text-lg text-gray-800">Order #{order.orderNumber}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          📅 {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                        order.status === 'delivered'
                          ? 'bg-gradient-to-r from-green-400 to-emerald-400 text-white'
                          : order.status === 'processing'
                          ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white'
                          : 'bg-gradient-to-r from-blue-400 to-cyan-400 text-white'
                      }`}>
                        {order.status === 'delivered' ? '✅ ' : order.status === 'processing' ? '⚡ ' : '📦 '}
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </div>
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                      <p className="text-gray-700">
                        <span className="font-bold text-purple-600">{order.items.length}</span> item(s) - 
                        <span className="font-bold text-pink-600 ml-2">${order.totalAmount.toFixed(2)}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
