import React from 'react';
import Link from 'next/link';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';

const blogs = [
  {
    id: 1,
    title: "Mastering Python Full Stack in 2024: A Complete Roadmap",
    excerpt: "Learn how to go from beginner to professional Python Full Stack developer with our comprehensive guide...",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=2070",
    date: "Mar 15, 2024",
    author: "BS IT Hub",
    category: "Career Guidance"
  },
  {
    id: 2,
    title: "Why Every Business Needs a Modern Progressive Web App (PWA)",
    excerpt: "Discover how PWAs are changing the landscape of user engagement and business efficiency in the digital age...",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2015",
    date: "Mar 12, 2024",
    author: "BS IT Hub",
    category: "Tech Trends"
  },
  {
    id: 3,
    title: "The Role of Data Science in Corporate Decision Making",
    excerpt: "How data-driven insights are helping modern organizations optimize their workflows and increase ROI...",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070",
    date: "Mar 10, 2024",
    author: "BS IT Hub",
    category: "Data Science"
  }
];

const BlogPage = () => {
  return (
    <div className="bg-white">
      <section className="bg-primary-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Our Blog</h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Stay updated with the latest trends in technology, career advice, and industry insights.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogs.map((blog) => (
              <article key={blog.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-all group">
                <div className="h-56 overflow-hidden">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-8 flex-grow">
                  <div className="flex items-center text-xs font-bold text-primary-600 uppercase mb-4">
                    <Tag size={14} className="mr-1" /> {blog.category}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">
                    <Link href={`/blog/${blog.id}`}>{blog.title}</Link>
                  </h2>
                  <p className="text-gray-500 mb-6 line-clamp-3">
                    {blog.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-6 border-t border-gray-50 text-sm text-gray-400">
                    <div className="flex items-center">
                      <Calendar size={14} className="mr-2" /> {blog.date}
                    </div>
                    <div className="flex items-center">
                      <User size={14} className="mr-2" /> {blog.author}
                    </div>
                  </div>
                </div>
                <div className="px-8 pb-8">
                  <Link href={`/blog/${blog.id}`} className="inline-flex items-center font-bold text-primary-600 hover:translate-x-2 transition-transform">
                    Read More <ArrowRight size={18} className="ml-2" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;