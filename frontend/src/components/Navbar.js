import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { FiShoppingCart } from 'react-icons/fi';

const Navbar = () => {
  const { totalItems } = useCart();

  return (
    <nav className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold text-white drop-shadow-lg hover:scale-105 transition-transform">
          🛍️ Shopify Store
        </Link>

        <div className="flex gap-8 items-center">
          <Link to="/" className="text-white font-semibold hover:text-yellow-200 transition-colors">
            Home
          </Link>
          <Link to="/products" className="text-white font-semibold hover:text-yellow-200 transition-colors">
            Products
          </Link>
          <Link to="/projects" className="text-white font-semibold hover:text-yellow-200 transition-colors">
            Our Projects
          </Link>
          <Link to="/cart" className="relative text-white hover:text-yellow-200 transition-colors">
            <FiShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-600 text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-bounce">
                {totalItems}
              </span>
            )}
          </Link>
          <Link
            to="/account"
            className="px-6 py-2 bg-yellow-400 text-purple-700 font-bold rounded-full hover:bg-white shadow-lg transform hover:scale-105 transition-all"
          >
            Account
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
