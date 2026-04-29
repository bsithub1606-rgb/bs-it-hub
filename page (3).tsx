import React from 'react';
import Link from 'next/link';
import { BookOpen, Clock, Globe, Briefcase, ChevronRight, CheckCircle2 } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

const courses = [
  {
    title: "Full Stack Python",
    duration: "4 Months",
    mode: "Online / Offline",
    description: "Master Python, Django, React, and Database management.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=2070"
  },
  {
    title: "Full Stack Java",
    duration: "4 Months",
    mode: "Online / Offline",
    description: "Core Java, Advanced Java, Spring Boot, and Frontend technologies.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=2070"
  },
  {
    title: "Data Science",
    duration: "5 Months",
    mode: "Online / Offline",
    description: "Statistics, Machine Learning, Deep Learning, and AI projects.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070"
  },
  {
    title: "Power BI",
    duration: "2 Months",
    mode: "Online / Offline",
    description: "Data visualization, DAX formulas, and professional reporting.",
    image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=2070"
  },
  {
    title: "Business Analyst",
    duration: "3 Months",
    mode: "Online / Offline",
    description: "Requirement gathering, Documentation, Agile, and SQL.",
    image: "https://images.unsplash.com/photo-1454165833767-02a6ed8a5874?auto=format&fit=crop&q=80&w=2070"
  },
  {
    title: "Graphic Design",
    duration: "3 Months",
    mode: "Online / Offline",
    description: "Adobe Photoshop, Illustrator, Figma, and Creative Design.",
    image: "https://images.unsplash.com/photo-1572044162444-ad60f128bde3?auto=format&fit=crop&q=80&w=2070"
  }
];

const TrainingPage = () => {
  return (
    <div className="bg-white">
      <section className="bg-primary-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Professional Software Training</h1>
              <p className="text-xl text-primary-100 mb-8">
                Gain real-world experience and get job-ready with our industry-leading courses. Learn from the best in Hyderabad.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center bg-primary-800/50 px-4 py-2 rounded-full border border-primary-700">
                  <CheckCircle2 size={18} className="text-primary-400 mr-2" />
                  <span>100% Placements</span>
                </div>
                <div className="flex items-center bg-primary-800/50 px-4 py-2 rounded-full border border-primary-700">
                  <CheckCircle2 size={18} className="text-primary-400 mr-2" />
                  <span>Real-time Projects</span>
                </div>
                <div className="flex items-center bg-primary-800/50 px-4 py-2 rounded-full border border-primary-700">
                  <CheckCircle2 size={18} className="text-primary-400 mr-2" />
                  <span>Expert Mentors</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-2xl p-2 hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=2070" 
                alt="Students training" 
                className="rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Explore Our Courses</h2>
            <p className="mt-4 text-xl text-gray-500">Industry-aligned curriculum designed for your success.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-600 mb-6 text-sm line-clamp-2">{course.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-6 pb-6 border-b border-gray-100">
                    <div className="flex items-center">
                      <Clock size={16} className="mr-2 text-primary-600" />
                      {course.duration}
                    </div>
                    <div className="flex items-center">
                      <Globe size={16} className="mr-2 text-primary-600" />
                      {course.mode}
                    </div>
                  </div>
                  
                  <button className="w-full bg-primary-50 text-primary-600 font-bold py-3 rounded-lg hover:bg-primary-600 hover:text-white transition-all flex items-center justify-center group">
                    View Syllabus <ChevronRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Join Training Program</h2>
            <p className="text-gray-600 mt-2">Fill the form below and our career counselor will call you.</p>
          </div>
          <ContactForm source="Training Page" />
        </div>
      </section>
    </div>
  );
};

export default TrainingPage;