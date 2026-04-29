import React from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Download, Search, Mail, Phone, ExternalLink } from 'lucide-react';

const LeadsPage = () => {
  const leads = [
    { id: 1, name: "Rahul Sharma", email: "rahul@example.com", phone: "+91 9876543210", interest: "Python Full Stack", date: "2024-03-15", source: "Training Page" },
    { id: 2, name: "Priya Singh", email: "priya@gmail.com", phone: "+91 8887776665", interest: "Data Science", date: "2024-03-14", source: "Home Page" },
    { id: 3, name: "Global Tech Solutions", email: "hr@globaltech.com", phone: "+91 7770001112", interest: "Corporate Training", date: "2024-03-14", source: "Corporate Page" },
    { id: 4, name: "Amit Kumar", email: "amit.k@outlook.com", phone: "+91 9001100223", interest: "Web Development", date: "2024-03-13", source: "Contact Page" },
    { id: 5, name: "Sneha Reddy", email: "sneha.r@gmail.com", phone: "+91 9988776655", interest: "Power BI", date: "2024-03-12", source: "Training Page" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Lead Management</h1>
            <p className="text-gray-500 text-sm">Review and export all inquiries received through the website.</p>
          </div>
          <button className="flex items-center bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition-all shadow-sm">
            <Download size={18} className="mr-2" /> Export to Excel
          </button>
        </div>

        {/* Filter Bar */}
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search leads by name or email..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-lg focus:ring-1 focus:ring-primary-500 text-sm"
            />
          </div>
          <select className="bg-gray-50 border-none rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary-500">
            <option>All Services</option>
            <option>Python Full Stack</option>
            <option>Data Science</option>
            <option>Corporate Training</option>
          </select>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Interest</th>
                  <th className="px-6 py-4">Contact</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Source</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50/50 transition-colors text-sm">
                    <td className="px-6 py-4 font-semibold text-gray-900">{lead.name}</td>
                    <td className="px-6 py-4">
                      <span className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-xs font-bold border border-primary-100">
                        {lead.interest}
                      </span>
                    </td>
                    <td className="px-6 py-4 space-y-1">
                      <div className="flex items-center text-gray-500">
                        <Mail size={14} className="mr-2" /> {lead.email}
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Phone size={14} className="mr-2" /> {lead.phone}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{lead.date}</td>
                    <td className="px-6 py-4">
                      <span className="text-gray-400 italic text-xs">{lead.source}</span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-primary-600 hover:bg-primary-50 p-2 rounded-lg transition-colors">
                        <ExternalLink size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-gray-50 flex items-center justify-between text-sm text-gray-500">
            <p>Showing 5 of 128 leads</p>
            <div className="flex space-x-2">
              <button className="px-4 py-1 border border-gray-200 rounded hover:bg-gray-50">Prev</button>
              <button className="px-4 py-1 border border-gray-200 rounded hover:bg-gray-50">Next</button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default LeadsPage;