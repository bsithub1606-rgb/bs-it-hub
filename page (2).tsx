import React from 'react';
import Link from 'next/link';
import { Code, Smartphone, BarChart, Globe, Palette, GraduationCap, CheckCircle2 } from 'lucide-react';

const services = [
  {
    id: 1,
    title: "Website Development",
    icon: Globe,
    description: "Custom, high-performance websites built with modern technologies.",
    features: ["Responsive Design", "SEO Optimization", "E-commerce Solutions", "CMS Integration"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072"
  },
  {
    id: 2,
    title: "App Development",
    icon: Smartphone,
    description: "Robust mobile applications for iOS and Android tailored to your business.",
    features: ["Native & Cross-platform", "UI/UX Design", "API Integration", "App Store Support"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=2070"
  },
  {
    id: 3,
    title: "Business Profile Services",
    icon: BarChart,
    description: "Professional business profile creation to enhance your brand's digital presence.",
    features: ["Brand Storytelling", "Professional Writing", "Visual Identity", "Marketing Materials"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2015"
  },
  {
    id: 4,
    title: "Graphic Design",
    icon: Palette,
    description: "Creative design solutions for logos, branding, and marketing assets.",
    features: ["Logo Design", "Social Media Graphics", "Print Design", "UI Design"],
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=2071"
  },
  {
    id: 5,
    title: "Corporate Training",
    icon: GraduationCap,
    description: "Empower your team with cutting-edge technical skills through our expert training.",
    features: ["Custom Curriculum", "On-site/Remote", "Hands-on Workshops", "Post-training Support"],
    image: "https://images.unsplash.com/photo-1524178232457-3aa24d995f5a?auto=format&fit=crop&q=80&w=2070"
  },
  {
    id: 6,
    title: "Business Software Solutions",
    icon: Code,
    description: "Custom software built to automate and optimize your business processes.",
    features: ["ERP Systems", "CRM Development", "Inventory Management", "Workflow Automation"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070"
  }
];

const ServicesPage = () => {
  return (
    <div className="bg-white">
      <section className="bg-primary-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Our IT Services</h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Innovative digital solutions designed to help your business scale and succeed in a competitive landscape.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col overflow-hidden group">
                <div className="h-56 overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-8 flex-grow">
                  <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mb-6">
                    <service.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-500">
                        <CheckCircle2 size={16} className="text-primary-500 mr-2 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="px-8 pb-8">
                  <Link href="/contact" className="block text-center border-2 border-primary-600 text-primary-600 font-bold py-3 rounded-lg hover:bg-primary-600 hover:text-white transition-all">
                    Enquire Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;