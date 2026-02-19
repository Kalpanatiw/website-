import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const categories = [
    { name: 'Electronics', image: '📱' },
    { name: 'Fashion', image: '👗' },
    { name: 'Home & Garden', image: '🏡' },
    { name: 'Sports', image: '⚽' },
  ];

  const features = [
    {
      icon: '🚚',
      title: 'Free Shipping',
      description: 'Free shipping on orders over $50',
    },
    {
      icon: '🔄',
      title: 'Easy Returns',
      description: '30-day easy return policy',
    },
    {
      icon: '💳',
      title: 'Secure Payment',
      description: 'Multiple secure payment options',
    },
    {
      icon: '💬',
      title: '24/7 Support',
      description: 'Round-the-clock customer support',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50 to-pink-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-6xl font-black mb-4 drop-shadow-xl">✨ Welcome to Shopify Store ✨</h1>
          <p className="text-2xl mb-8 font-light drop-shadow-lg">Discover amazing products at unbeatable prices</p>
          <Link
            to="/products"
            className="inline-block bg-white text-purple-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 shadow-2xl transform hover:scale-110 transition duration-300"
          >
            🛍️ Shop Now
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16 text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">📱 Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/products?category=${category.name}`}
                className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl p-8 text-center hover:shadow-2xl transition transform hover:scale-105 hover:rotate-1 text-white"
              >
                <div className="text-7xl mb-4 drop-shadow-lg">{category.image}</div>
                <h3 className="text-2xl font-bold drop-shadow-md">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16 text-center bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">⭐ Why Shop With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="bg-white rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 border-2 border-gradient">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-purple-600">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <section className="bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4 drop-shadow-xl">🎉 Limited Time Offer</h2>
          <p className="text-2xl mb-8 font-light drop-shadow-lg">Get 20% off on your first purchase with code: <span className="font-bold bg-white text-red-600 px-4 py-2 rounded-full">WELCOME20</span></p>
          <Link
            to="/products"
            className="inline-block bg-white text-red-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-200 shadow-2xl transform hover:scale-110 transition duration-300"
          >
            🏃 Shop the Sale
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
