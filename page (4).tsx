import React from 'react';
import { Target, Eye, Award, CheckCircle2 } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-primary-900 py-24 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Empowering the Next Generation of IT Professionals</h1>
            <p className="text-xl text-primary-100">
              BS IT Hub is Hyderabad's premier destination for high-quality software training and innovative business solutions.
            </p>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-1/3 h-full bg-primary-800 opacity-20 transform skew-x-12 translate-x-1/2"></div>
      </section>

      {/* Intro Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Real-time Learning & Business Excellence</h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Founded with a vision to bridge the gap between academic learning and industry requirements, BS IT Hub has evolved into a comprehensive IT solutions provider.
                </p>
                <p>
                  We don't just teach code; we build careers. Our training programs are designed by industry veterans who bring real-world projects into the classroom. Simultaneously, our development wing provides cutting-edge digital products to businesses worldwide.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="border-l-4 border-primary-600 pl-4">
                  <h4 className="text-3xl font-bold text-gray-900">10+</h4>
                  <p className="text-gray-500">Expert Mentors</p>
                </div>
                <div className="border-l-4 border-primary-600 pl-4">
                  <h4 className="text-3xl font-bold text-gray-900">500+</h4>
                  <p className="text-gray-500">Students Placed</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2071" 
                alt="Our Team" 
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg hidden md:block border border-gray-100">
                <div className="flex items-center space-x-3 text-primary-600">
                  <Award size={32} />
                  <div>
                    <p className="font-bold text-gray-900">Certified Training</p>
                    <p className="text-sm text-gray-500">Industry Recognized</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mb-6">
                <Target size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide accessible, high-quality technical education and innovative IT services that empower individuals to achieve professional growth and enable businesses to thrive in the digital economy.
              </p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mb-6">
                <Eye size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted global hub for software training and digital solutions, recognized for creating skilled professionals and delivering impactful technology for a better future.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;