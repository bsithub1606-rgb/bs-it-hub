import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, BookOpen, Briefcase, FileText, Settings, Users, ArrowUpRight, LogOut, Package, Image as ImageIcon } from 'lucide-react';

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const sidebarLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
    { name: 'Leads', icon: Users, href: '/admin/leads' },
    { name: 'Courses', icon: BookOpen, href: '/admin/courses' },
    { name: 'Services', icon: Briefcase, href: '/admin/services' },
    { name: 'Blogs', icon: FileText, href: '/admin/blogs' },
    { name: 'Portfolio', icon: ImageIcon, href: '/admin/portfolio' },
    { name: 'Settings', icon: Settings, href: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex-shrink-0 flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold tracking-wider text-primary-400">BS IT HUB <span className="text-xs block text-gray-400">ADMIN PANEL</span></h1>
        </div>
        
        <nav className="flex-grow px-4 space-y-2 mt-4">
          {sidebarLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium group"
            >
              <link.icon className="mr-3 text-gray-400 group-hover:text-primary-400" size={20} />
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button className="flex items-center w-full px-4 py-3 rounded-lg hover:bg-red-900/30 text-red-400 transition-colors text-sm font-medium">
            <LogOut className="mr-3" size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow overflow-auto">
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8">
          <h2 className="text-lg font-semibold text-gray-800">Welcome Back, Admin</h2>
          <div className="flex items-center space-x-4">
            <Link href="/" target="_blank" className="text-sm text-primary-600 flex items-center hover:underline">
              View Website <ArrowUpRight size={16} className="ml-1" />
            </Link>
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold">
              A
            </div>
          </div>
        </header>

        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;