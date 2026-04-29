import React from 'react';
import { ExternalLink, Layers, Search, Monitor, Smartphone, Layout } from 'lucide-react';

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Website Projects",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=2089",
    description: "Full-stack e-commerce solution with payment integration."
  },
  {
    title: "Healthcare Mobile App",
    category: "App Projects",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2070",
    description: "A comprehensive health tracking and doctor appointment app."
  },
  {
    title: "Financial Dashboard",
    category: "Data/Dashboard Projects",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070",
    description: "Complex data visualization dashboard for investment tracking."
  },
  {
    title: "Real Estate Portal",
    category: "Website Projects",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=2073",
    description: "Property listing website with advanced search and filters."
  },
  {
    title: "Education Management",
    category: "Student Projects",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=1974",
    description: "A project built by our Python Full Stack batch students."
  },
  {
    title: "Brand Identity Design",
    category: "Graphic Design Work",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=2071",
    description: "Complete branding and logo design for a tech startup."
  }
];

const categories = ["All", "Website Projects", "App Projects", "Graphic Design Work", "Data/Dashboard Projects", "Student Projects"];

const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = React.useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="bg-white">
      <section className="bg-primary-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Our Portfolio</h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            A showcase of our recent projects, digital solutions, and exceptional student work.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat 
                  ? "bg-primary-600 text-white shadow-lg" 
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div key={index} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
                <div className="h-64 overflow-hidden relative">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-primary-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="bg-white text-primary-600 p-3 rounded-full shadow-lg">
                      <Search size={24} />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">{project.category}</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-500 text-sm">{project.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Corporate training highlight */}
          <div className="mt-24 bg-gray-50 rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Corporate Training Portfolio</h2>
              <p className="text-gray-600 text-lg mb-8">
                We have successfully delivered specialized training programs to over 50+ corporate clients across various industries including Fintech, Healthcare, and E-commerce.
              </p>
              <Link href="/corporate-training" className="inline-flex items-center text-primary-600 font-bold hover:underline">
                Learn about Corporate Training <ExternalLink size={18} className="ml-2" />
              </Link>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" className="rounded-xl" alt="Corporate" />
              <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800" className="rounded-xl mt-8" alt="Meeting" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;