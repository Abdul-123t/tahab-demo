import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <span className="section-subtitle">Connect</span>
            <h2 className="section-title">Get in Touch</h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Have questions about our services or need assistance with your booking? 
              Our team is available 24/7 to ensure your stay is flawless.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-white p-4 rounded-xl shadow-md text-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy text-lg">Call Us</h4>
                  <p className="text-gray-600">+234 704 350 5550</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="bg-white p-4 rounded-xl shadow-md text-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy text-lg">Location</h4>
                  <p className="text-gray-600">Ijebu Ode, Ogun State, Nigeria</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="bg-white p-4 rounded-xl shadow-md text-gold">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy text-lg">Email</h4>
                  <p className="text-gray-600">info@tahabhotel.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-gold outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy">Phone Number</label>
                    <input type="tel" placeholder="+234..." className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-gold outline-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy">Message</label>
                  <textarea rows="4" placeholder="Tell us how we can help..." className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-gold outline-none"></textarea>
                </div>
                <button className="w-full btn-primary flex items-center justify-center gap-2 py-5 text-lg">
                  <Send size={20} />
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
