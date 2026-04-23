import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Home } from 'lucide-react';

const Booking = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-navy rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/3 bg-gold p-12 text-white flex flex-col justify-center">
            <h2 className="text-4xl font-bold mb-6 leading-tight">Ready to Book Your Stay?</h2>
            <p className="text-white/80 mb-8 text-lg">
              Check availability and experience the best hospitality Ijebu Ode has to offer.
            </p>
            <div className="flex items-center gap-4 text-2xl font-bold">
              <span>+234 704 350 5550</span>
            </div>
          </div>

          <div className="lg:w-2/3 p-12 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="space-y-2">
                <label className="text-navy font-bold flex items-center gap-2">
                  <Calendar size={18} /> Check-In
                </label>
                <input 
                  type="date" 
                  className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-gold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-navy font-bold flex items-center gap-2">
                  <Calendar size={18} /> Check-Out
                </label>
                <input 
                  type="date" 
                  className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-gold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-navy font-bold flex items-center gap-2">
                  <Home size={18} /> Room Type
                </label>
                <select className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-gold appearance-none bg-white">
                  <option>Standard Room</option>
                  <option>Executive Suite</option>
                  <option>Presidential Suite</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-navy font-bold flex items-center gap-2">
                  <Users size={18} /> Guests
                </label>
                <select className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-gold appearance-none bg-white">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3+ Guests</option>
                </select>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-navy text-white py-5 rounded-2xl text-xl font-bold shadow-xl hover:bg-navy-dark transition-all"
            >
              Check Availability
            </motion.button>
            <p className="text-center text-gray-400 mt-6 text-sm">
              * This is a prototype preview. No charges will be made.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
