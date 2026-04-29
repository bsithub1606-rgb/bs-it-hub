import React from 'react';
import ContactForm from '@/components/ContactForm';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-primary-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contact Us</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to us for training inquiries or software solutions.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-primary-50 p-3 rounded-lg text-primary-600 mr-4">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Phone</p>
                      <p className="text-gray-600">+91 8688163921</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-primary-50 p-3 rounded-lg text-primary-600 mr-4">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Email</p>
                      <p className="text-gray-600">bsithub1606@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-primary-50 p-3 rounded-lg text-primary-600 mr-4">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Location</p>
                      <p className="text-gray-600">Dilsukhnagar Metro Station, Hyderabad</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-primary-50 p-3 rounded-lg text-primary-600 mr-4">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Business Hours</p>
                      <p className="text-gray-600">Mon - Sat: 9:00 AM - 7:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-xl overflow-hidden h-64 border border-gray-200">
                <iframe
                  title="BS IT Hub Location"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src="https://maps.google.com/maps?q=Dilsukhnagar%20Metro%20Station,%20Hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
                />
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-gray-50 p-1 rounded-2xl">
                <ContactForm source="Contact Page" />
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;