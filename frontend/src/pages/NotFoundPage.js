import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-pink-50 flex flex-col items-center justify-center px-4">
      <div className="text-center space-y-8 max-w-2xl">
        <div className="text-9xl font-black drop-shadow-2xl">
          4️⃣0️⃣4️⃣
        </div>
        <h1 className="text-7xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent drop-shadow-lg">
          Oops!
        </h1>
        <p className="text-3xl text-gray-700 font-bold">
          Page Not Found
        </p>
        <p className="text-xl text-gray-600 leading-relaxed">
          The page you're looking for might have been removed or is temporarily unavailable. 
          Don't worry, let's get you back on track! 🛍️
        </p>
        
        <div className="flex flex-col gap-4 sm:flex-row justify-center mt-10">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white px-10 py-4 rounded-lg hover:shadow-2xl transform hover:scale-105 transition font-bold text-lg"
          >
            🏠 Go Home
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 border-4 border-purple-600 text-purple-600 px-10 py-4 rounded-lg hover:bg-purple-50 transform hover:scale-105 transition font-bold text-lg"
          >
            🛒 Continue Shopping
          </Link>
        </div>

        <div className="mt-16 p-8 bg-white rounded-2xl shadow-xl border-4 border-gradient">
          <h2 className="text-2xl font-bold text-purple-600 mb-4">Feeling Lost?</h2>
          <p className="text-gray-600 mb-6">Here are some helpful links to get you started:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link to="/" className="p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg text-center font-semibold text-purple-700 hover:shadow-lg transition">
              🏠 Home
            </Link>
            <Link to="/products" className="p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg text-center font-semibold text-purple-700 hover:shadow-lg transition">
              📦 Products
            </Link>
            <Link to="/cart" className="p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg text-center font-semibold text-purple-700 hover:shadow-lg transition">
              🛒 Cart
            </Link>
            <Link to="/projects" className="p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg text-center font-semibold text-purple-700 hover:shadow-lg transition">
              ⭐ Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
