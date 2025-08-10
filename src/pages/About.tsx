import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="bg-gray-100 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">About [Company Name]</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Pioneering the future of AIoT-powered automation to transform industries worldwide.
        </p>
      </section>

      {/* Company Overview */}
      <section className="py-16 max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-6 text-center">Who We Are</h2>
        <p className="text-lg mb-4">
          [Company Name] is a leading innovator in AI and IoT integration, delivering cutting-edge automation solutions for industries like agriculture, manufacturing, logistics, and energy management. Our technology optimizes processes, reduces costs, and enhances productivity, empowering businesses to thrive in a connected world.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
            <p className="text-lg">
              To revolutionize industries by integrating Artificial Intelligence and the Internet of Things, creating smarter, more efficient systems that drive sustainable growth.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
            <p className="text-lg">
              To be the global leader in AIoT solutions, enabling businesses to achieve unparalleled efficiency and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-6 text-center">Our Team</h2>
        <p className="text-lg mb-8 text-center">
          Our leadership team drives innovation and excellence in AIoT solutions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h4 className="text-xl font-semibold mb-2">ANR</h4>
            <p className="text-gray-600">Chief Technology Officer</p>
            <p className="mt-2">Architects AIoT systems, builds scalable AI models, and ensures robust tech infrastructure.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h4 className="text-xl font-semibold mb-2">GR</h4>
            <p className="text-gray-600">Chief Innovation Officer</p>
            <p className="mt-2">Leads IoT integration and develops user-friendly mobile/web solutions.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h4 className="text-xl font-semibold mb-2">PR</h4>
            <p className="text-gray-600">Chief Operating Officer</p>
            <p className="mt-2">Manages operations, hardware deployment, and quality assurance.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h4 className="text-xl font-semibold mb-2">Sid</h4>
            <p className="text-gray-600">Chief Business & HR Officer</p>
            <p className="mt-2">Drives business strategy, HR, and global market expansion.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <h2 className="text-3xl font-bold mb-4">Join Our Journey</h2>
        <p className="text-lg mb-8 max-w-xl mx-auto">
          Ready to explore how [Company Name] can transform your business? Contact us today!
        </p>
        <Link to="/contact">
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
            Get in Touch
          </button>
        </Link>
      </section>
    </div>
  );
};

export default About;