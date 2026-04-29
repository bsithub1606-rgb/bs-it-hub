import React from 'react';
import { Shield, Zap, Globe, Cpu, BarChart3, Users2, BadgeCheck } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

const CorporateTrainingPage = () => {
  return (
    <div className="bg-white">
      <section className="bg-primary-900 py-24 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">Scale Your Workforce with Expert Training</h1>
            <p className="text-xl text-primary-100 mb-8">
              Customized learning paths designed to keep your team at the forefront of technological innovation.
            </p>
            <a href="#enquiry" className="bg-white text-primary-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all inline-block shadow-xl">
              Partner With Us
            </a>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
            <div className="bg-primary-800 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
              <Users2 size={40} className="text-primary-400 mb-4" />
              <h4 className="font-bold text-2xl">50+</h4>
              <p className="text-primary-200 text-sm uppercase">Clients</p>
            </div>
            <div className="bg-primary-700 p-6 rounded-2xl flex flex-col items-center justify-center text-center mt-8">
              <BadgeCheck size={40} className="text-primary-400 mb-4" />
              <h4 className="font-bold text-2xl">100%</h4>
              <p className="text-primary-200 text-sm uppercase">Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Training Areas</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We provide specialized training in the most critical domains for modern business growth.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Python & AI", icon: Cpu },
              { title: "Java Full Stack", icon: Globe },
              { title: "Data & BI", icon: BarChart3 },
              { title: "BA & SQL", icon: Zap }
            ].map((item, i) => (
              <div key={i} className="p-8 border border-gray-100 rounded-2xl hover:border-primary-200 hover:shadow-lg transition-all text-center">
                <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon size={30} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070" className="rounded-3xl shadow-2xl" alt="Training delivery" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Why Corporate Partner with BS IT Hub?</h2>
              <div className="space-y-6">
                {[
                  { t: "Customized Delivery Methods", d: "On-site, Virtual Instructor-led, or Hybrid models to fit your schedule." },
                  { t: "Curriculum Alignment", d: "We tailor our syllabus to match your specific technology stack and project needs." },
                  { t: "Hands-on Workshops", d: "Focus on practical application rather than just theoretical knowledge." },
                  { t: "Measurable ROI", d: "Pre and post-training assessments to track team progress and skill acquisition." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <div className="bg-primary-600 rounded-full p-1 mr-4 mt-1">
                      <BadgeCheck className="text-white" size={16} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{item.t}</h4>
                      <p className="text-gray-600 text-sm">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-12">Industries We Serve</h2>
          <div className="flex flex-wrap justify-center gap-10 opacity-60">
            {["Finance", "Healthcare", "Retail", "Manufacturing", "Tech Startups", "Government"].map(ind => (
              <span key={ind} className="text-xl font-bold text-gray-400">{ind}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="enquiry" className="py-20 bg-primary-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Request a Training Proposal</h2>
            <p className="text-primary-100 mt-4">Tell us about your team's requirements and we'll build a custom plan for you.</p>
          </div>
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
            <ContactForm source="Corporate Training Page" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CorporateTrainingPage;