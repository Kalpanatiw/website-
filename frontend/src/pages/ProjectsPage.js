import React from 'react';
import { Link } from 'react-router-dom';
import { FaExternalLinkAlt } from 'react-icons/fa';

const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      name: '🎮 Alabay Game Platform',
      description: 'An exciting gaming platform with interactive games, merchandise store, and vibrant community features.',
      features: ['Multiple Games', 'Game Shop', 'Tokenomics', 'Social Features', 'Gallery'],
      color: 'from-blue-400 to-cyan-400',
      link: '#alabay',
      folder: 'Alabay-Game-main',
      stats: {
        games: '5+',
        users: '1000+',
        transactions: '500+'
      }
    },
    {
      id: 2,
      name: '📈 Stock Market Dashboard',
      description: 'A comprehensive stock market analysis platform with real-time data, charts, and trading insights.',
      features: ['Live Charts', 'Stock Analysis', 'Market Overview', 'Trading Tools', 'Theme Support'],
      color: 'from-purple-400 to-pink-400',
      link: '#stocks',
      folder: 'MS-Stock-Market-Website-main',
      stats: {
        stocks: '5000+',
        users: '2000+',
        daily_trades: '10000+'
      }
    },
    {
      id: 3,
      name: '🧠 Quiz Application',
      description: 'An interactive quiz platform for learning and testing knowledge across various subjects.',
      features: ['Multiple Quizzes', 'Score Tracking', 'Categories', 'Leaderboard', 'Certificates'],
      color: 'from-green-400 to-emerald-400',
      link: '#quiz',
      folder: 'quiz-app-main',
      stats: {
        quizzes: '100+',
        participants: '5000+',
        completion_rate: '85%'
      }
    },
    {
      id: 4,
      name: '🛍️ Shopify E-Commerce',
      description: 'Our flagship e-commerce platform with complete shopping experience, payments, and admin dashboard.',
      features: ['Product Catalog', 'Shopping Cart', 'Payments', 'Orders', 'Admin Panel'],
      color: 'from-pink-400 to-rose-400',
      link: '/',
      folder: 'shopify-ecommerce-platform',
      stats: {
        products: '8+',
        users: '100+',
        orders: '50+'
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50 to-pink-50 py-12">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 mb-16">
        <div className="text-center">
          <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow-lg">
            ⭐ Our Amazing Projects ⭐
          </h1>
          <p className="text-2xl text-gray-700 mb-2">
            Explore our collection of world-class web platforms
          </p>
          <p className="text-lg text-gray-600">
            Built with passion, designed with precision, deployed with excellence
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition transform hover:scale-105 border-4 border-gradient"
            >
              {/* Color Header */}
              <div className={`bg-gradient-to-r ${project.color} h-32 relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-5 right-5 w-20 h-20 bg-white rounded-full opacity-20"></div>
                </div>
                <div className="p-6 text-white font-bold text-2xl drop-shadow-lg relative z-10">
                  {project.name.split('\n')[0]}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{project.name}</h3>
                <p className="text-gray-600 mb-6 text-base">{project.description}</p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-bold text-purple-600 mb-3">✨ Key Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 text-sm font-semibold rounded-full border border-purple-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                  {Object.entries(project.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{value}</div>
                      <div className="text-xs text-gray-600 capitalize">{key.replace(/_/g, ' ')}</div>
                    </div>
                  ))}
                </div>

                {/* Button */}
                <a
                  href={project.link === '/' ? '/' : '#'}
                  onClick={(e) => {
                    if (project.link !== '/' && project.link !== '#') {
                      e.preventDefault();
                    }
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-lg hover:shadow-xl transform hover:scale-105 transition"
                >
                  {project.link === '/' ? '🛍️ Visit Store' : '🔗 Visit Project'}
                  <FaExternalLinkAlt size={18} />
                </a>

                <p className="text-xs text-gray-500 mt-3 text-center">
                  Folder: <code className="bg-gray-100 px-2 py-1 rounded">{project.folder}</code>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-12 text-white text-center shadow-2xl">
          <h2 className="text-4xl font-bold mb-4 drop-shadow-lg">🚀 Ready to Build Your Own Platform?</h2>
          <p className="text-xl mb-8 drop-shadow-lg">
            Join our developer community and create amazing web experiences
          </p>
          <Link
            to="/"
            className="inline-block bg-white text-purple-600 px-12 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 shadow-xl transform hover:scale-110 transition"
          >
            💡 Get Started Now
          </Link>
        </section>

        {/* Tech Stack Section */}
        <section className="mt-16">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            🛠️ Technologies We Use
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { icon: '⚛️', name: 'React' },
              { icon: '🟢', name: 'Node.js' },
              { icon: '📦', name: 'MongoDB' },
              { icon: '🎨', name: 'TailwindCSS' },
              { icon: '🔐', name: 'JWT Auth' },
              { icon: '💳', name: 'Stripe' },
              { icon: '🚀', name: 'Express' },
              { icon: '🗄️', name: 'Database' },
              { icon: '⚡', name: 'Performance' },
              { icon: '🔒', name: 'Security' },
              { icon: '📱', name: 'Responsive' },
              { icon: '🌐', name: 'Full Stack' }
            ].map((tech, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition transform hover:scale-105 border-2 border-purple-200"
              >
                <div className="text-4xl mb-2">{tech.icon}</div>
                <p className="font-bold text-gray-700">{tech.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="mt-16 bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">💬 Have Questions?</h2>
          <p className="text-gray-700 mb-6">
            We're always excited to discuss new projects and ideas. Feel free to reach out!
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transform hover:scale-105 transition">
              📧 Email Us
            </button>
            <button className="bg-white text-purple-600 border-2 border-purple-600 px-8 py-3 rounded-full font-bold hover:shadow-lg transform hover:scale-105 transition">
              🔗 Connect
            </button>
          </div>
        </section>
      </section>

      {/* Footer Stats */}
      <section className="bg-gradient-to-r from-gray-900 to-purple-900 text-white mt-16 rounded-t-3xl py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">4</div>
            <p className="text-gray-300">Projects</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">10K+</div>
            <p className="text-gray-300">Users</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">50K+</div>
            <p className="text-gray-300">Code Lines</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">100%</div>
            <p className="text-gray-300">Satisfaction</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
