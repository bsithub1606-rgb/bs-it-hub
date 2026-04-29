import React from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Users, BookOpen, FileText, MousePointerClick, TrendingUp, Calendar } from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon }: any) => (
  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-primary-50 text-primary-600 rounded-lg">
        <Icon size={24} />
      </div>
      <span className="text-green-500 text-sm font-bold flex items-center">
        <TrendingUp size={16} className="mr-1" /> {change}
      </span>
    </div>
    <h3 className="text-gray-500 text-sm font-medium uppercase">{title}</h3>
    <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
  </div>
);

const AdminDashboard = () => {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-500">Monitor your leads and website performance.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Leads" value="128" change="+12%" icon={Users} />
          <StatCard title="Active Courses" value="14" change="0%" icon={BookOpen} />
          <StatCard title="Blog Posts" value="45" change="+5" icon={FileText} />
          <StatCard title="Site Visits" value="2.4k" change="+18%" icon={MousePointerClick} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Leads */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-900">Recent Inquiries</h3>
              <button className="text-primary-600 text-sm font-bold hover:underline">View All</button>
            </div>
            <div className="divide-y divide-gray-50">
              {[
                { name: "Rahul Sharma", course: "Python Full Stack", date: "2 mins ago" },
                { name: "Priya Singh", course: "Data Science", date: "1 hour ago" },
                { name: "Global Tech", course: "Corporate Training", date: "4 hours ago" },
                { name: "Amit Kumar", course: "Web Development", date: "Yesterday" }
              ].map((lead, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-500 mr-4">
                      {lead.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{lead.name}</p>
                      <p className="text-gray-500 text-xs">{lead.course}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 flex items-center">
                    <Calendar size={12} className="mr-1" /> {lead.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-gray-900 mb-6">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 bg-primary-50 rounded-xl text-primary-700 hover:bg-primary-100 transition-colors text-left group">
                <FileText className="mb-2 group-hover:scale-110 transition-transform" />
                <p className="font-bold text-sm">Post Blog</p>
                <p className="text-xs text-primary-600/70">Daily updates</p>
              </button>
              <button className="p-4 bg-green-50 rounded-xl text-green-700 hover:bg-green-100 transition-colors text-left group">
                <Users className="mb-2 group-hover:scale-110 transition-transform" />
                <p className="font-bold text-sm">Export Leads</p>
                <p className="text-xs text-green-600/70">Download Excel</p>
              </button>
              <button className="p-4 bg-purple-50 rounded-xl text-purple-700 hover:bg-purple-100 transition-colors text-left group">
                <BookOpen className="mb-2 group-hover:scale-110 transition-transform" />
                <p className="font-bold text-sm">Add Course</p>
                <p className="text-xs text-purple-600/70">Update syllabus</p>
              </button>
              <button className="p-4 bg-orange-50 rounded-xl text-orange-700 hover:bg-orange-100 transition-colors text-left group">
                <TrendingUp className="mb-2 group-hover:scale-110 transition-transform" />
                <p className="font-bold text-sm">Update Banner</p>
                <p className="text-xs text-orange-600/70">Homepage offers</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;