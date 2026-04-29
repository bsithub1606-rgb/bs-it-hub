import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">BS IT HUB</h2>
            <p className="text-sm leading-relaxed">
              Empowering students and businesses with cutting-edge IT solutions and professional software training. Your bridge to a successful digital career.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-primary-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-primary-400 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-primary-400 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-primary-400 transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">IT Solutions</Link></li>
              <li><Link href="/training" className="hover:text-white transition-colors">Software Training</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition-colors">Our Portfolio</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Insights & Blogs</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="mr-3 text-primary-500 shrink-0" size={18} />
                <span>Dilsukhnagar Metro Station, Hyderabad</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-3 text-primary-500 shrink-0" size={18} />
                <span>+91 8688163921</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-3 text-primary-500 shrink-0" size={18} />
                <span>bsithub1606@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe for the latest updates and courses.</p>
            <form className="flex">
              <input
                type="email"
                placeholder="Email address"
                className="bg-gray-800 border-none rounded-l-md px-4 py-2 w-full focus:ring-1 focus:ring-primary-500 text-sm"
              />
              <button className="bg-primary-600 px-4 py-2 rounded-r-md hover:bg-primary-700 transition-all text-sm font-bold">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} BS IT HUB. All rights reserved. | Professional IT Training & Solutions</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;