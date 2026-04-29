import React from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Plus, Search, Edit2, Trash2, Eye } from 'lucide-react';

const BlogsAdminPage = () => {
  const blogs = [
    { id: 1, title: "Top 10 Benefits of Python in 2024", category: "Technology", date: "Mar 15, 2024", status: "Published" },
    { id: 2, title: "How to Start a Career in Data Science", category: "Education", date: "Mar 14, 2024", status: "Published" },
    { id: 3, title: "Web Development Trends to Watch", category: "IT Solutions", date: "Mar 12, 2024", status: "Draft" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Blog Management</h1>
            <p className="text-gray-500 text-sm">Post daily blogs and optimize them for SEO.</p>
          </div>
          <button className="flex items-center bg-primary-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-primary-700 transition-all shadow-sm">
            <Plus size={18} className="mr-2" /> Create New Post
          </button>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Post Title</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {blogs.map((blog) => (
                  <tr key={blog.id} className="hover:bg-gray-50/50 transition-colors text-sm">
                    <td className="px-6 py-4 font-semibold text-gray-900">{blog.title}</td>
                    <td className="px-6 py-4 text-gray-500">{blog.category}</td>
                    <td className="px-6 py-4 text-gray-500">{blog.date}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        blog.status === "Published" ? "bg-green-50 text-green-700 border border-green-100" : "bg-gray-50 text-gray-600 border border-gray-200"
                      }`}>
                        {blog.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                          <Eye size={18} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                          <Edit2 size={18} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default BlogsAdminPage;