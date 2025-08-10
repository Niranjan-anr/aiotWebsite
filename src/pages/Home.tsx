import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-700 via-indigo-600 to-purple-600 text-white py-16 sm:py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')] opacity-10"></div>
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 tracking-tight animate-fade-in">
            Welcome to [Company Name]
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-6 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-100">
            Revolutionizing industries with AIoT-powered automation for smarter processes, lower costs, and higher productivity.
          </p>
          <Link to="/booking">
            <button className="bg-white text-blue-700 px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-base sm:text-lg shadow-lg hover:bg-blue-100 transition-transform transform hover:scale-105">
              Book a Consultation
            </button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 bg-white">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 text-gray-800">Why Choose Our AIoT Solutions?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
          <div className="bg-gray-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-blue-600">Smart Automation</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Tailored AIoT systems for agriculture, manufacturing, and logistics to streamline operations.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-blue-600">Cost Efficiency</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Data-driven insights and automation to reduce operational costs significantly.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-blue-600">Scalable Solutions</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Flexible systems that scale with your business, from startups to enterprises.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 text-center bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Ready to Transform Your Business?</h2>
        <p className="text-base sm:text-lg mb-6 sm:mb-8 max-w-xl mx-auto">
          Contact our team to discover how AIoT can drive your success.
        </p>
        <Link to="/contact">
          <button className="bg-white text-indigo-600 px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-base sm:text-lg shadow-lg hover:bg-gray-100 transition-transform transform hover:scale-105">
            Get in Touch
          </button>
        </Link>
      </section>
    </div>
  );
};

export default Home;