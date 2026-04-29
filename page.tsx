import React from 'react';
import Link from 'next/link';
import { ArrowRight, Code, BookOpen, Briefcase, Users, CheckCircle2 } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Welcome to BS IT Hub</span>{' '}
                <span className="block text-primary-600 xl:inline">Software Training & IT Solutions</span>
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                We provide professional software training, website development, app development, business profile services, graphic design, and corporate training to help businesses and students succeed in the digital world.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start space-x-0 sm:space-x-4 space-y-4 sm:space-y-0">
                <Link
                  href="/contact"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 md:py-4 md:text-lg md:px-10"
                >
                  Contact Us
                </Link>
                <Link
                  href="/training"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary-700 bg-primary-100 hover:bg-primary-200 md:py-4 md:text-lg md:px-10"
                >
                  Join Training
                </Link>
                <Link
                  href="/services"
                  className="w-full flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                >
                  Our Services
                </Link>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070"
          alt="Professional team working on software"
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 mb-6">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const Home = () => {
  return (
    <div className="bg-white">
      <Hero />
      
      {/* Services Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Our Expertise</h2>
            <p className="mt-4 text-xl text-gray-500">Comprehensive IT solutions tailored for your business growth.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Code} 
              title="Web Development" 
              description="High-performance, SEO-friendly websites built with modern technologies like React and Next.js."
            />
            <FeatureCard 
              icon={Briefcase} 
              title="App Development" 
              description="Custom mobile applications for iOS and Android designed for optimal user experience."
            />
            <FeatureCard 
              icon={Users} 
              title="Corporate Training" 
              description="Upskill your workforce with our expert-led corporate training programs in latest technologies."
            />
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700">
              View All Services <ArrowRight className="ml-2" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Courses Highlights */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Featured Courses</h2>
              <p className="mt-4 text-xl text-gray-500">Master the skills in-demand by the industry leaders.</p>
            </div>
            <Link href="/training" className="bg-primary-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-700 transition-all">
              Browse All Courses
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Full Stack Python', 'Full Stack Java', 'Data Science', 'Power BI'].map((course) => (
              <div key={course} className="group relative overflow-hidden rounded-xl border border-gray-200">
                <div className="aspect-w-16 aspect-h-9 h-48 bg-gray-200">
                  <img 
                    src={`https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800`}
                    alt={course}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900">{course}</h3>
                  <div className="mt-4 flex items-center text-sm text-gray-500">
                    <CheckCircle2 className="text-green-500 mr-2" size={16} />
                    Real-time Projects
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <CheckCircle2 className="text-green-500 mr-2" size={16} />
                    Placement Support
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:justify-between">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-extrabold sm:text-4xl mb-6">Why Choose BS IT Hub?</h2>
              <ul className="space-y-6">
                {[
                  'Hands-on practical learning experience',
                  'Industry-expert mentors with years of experience',
                  '100% placement assistance and interview prep',
                  'Flexible learning: Online & Offline modes',
                  'Affordable pricing for premium quality education'
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <div className="bg-primary-500/20 p-1 rounded-full mr-4">
                      <CheckCircle2 className="text-primary-400" size={24} />
                    </div>
                    <span className="text-lg text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12 lg:mt-0 lg:w-1/2 flex justify-center">
              <img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=2070" 
                alt="Students learning" 
                className="rounded-2xl shadow-2xl max-w-md w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary-600 rounded-2xl p-8 md:p-16 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Career in IT?</h2>
              <p className="text-xl mb-10 text-primary-100 max-w-2xl mx-auto">
                Join our upcoming batches or get a free consultation for your business IT needs.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/contact" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all">
                  Get Started Today
                </Link>
                <a href="tel:+918688163921" className="bg-primary-700 text-white border border-primary-500 px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary-800 transition-all flex items-center justify-center">
                  <Phone className="mr-2" size={20} /> Call Us Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;