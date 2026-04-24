import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Home, CheckCircle } from 'lucide-react';

const Booking = () => {
  return (
    <section id="booking" className="relative py-24 overflow-hidden">
      {/* Background with Luxury Visual */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-fixed bg-center"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1600')` 
        }}
      >
        <div className="absolute inset-0 bg-navy-dark/80 backdrop-blur-[2px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold font-medium uppercase tracking-[0.3em] text-sm"
            >
              Reservations
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mt-4"
            >
              Book Your <span className="text-gold">Stay</span>
            </motion.h2>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden p-1 md:p-2"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
              {/* Check In/Out */}
              <div className="p-6 border-b md:border-b-0 md:border-r border-gray-100 group cursor-pointer hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3 mb-2 text-gold">
                  <Calendar size={18} />
                  <span className="text-xs uppercase tracking-widest font-bold">Check In - Out</span>
                </div>
                <p className="text-navy font-bold">24 Oct - 27 Oct</p>
                <p className="text-xs text-gray-400 mt-1">Select Dates</p>
              </div>

              {/* Guests */}
              <div className="p-6 border-b md:border-b-0 md:border-r border-gray-100 group cursor-pointer hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3 mb-2 text-gold">
                  <Users size={18} />
                  <span className="text-xs uppercase tracking-widest font-bold">Guests</span>
                </div>
                <p className="text-navy font-bold">2 Adults, 1 Child</p>
                <p className="text-xs text-gray-400 mt-1">Manage Guests</p>
              </div>

              {/* Room Type */}
              <div className="p-6 border-b md:border-b-0 md:border-r border-gray-100 group cursor-pointer hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3 mb-2 text-gold">
                  <Home size={18} />
                  <span className="text-xs uppercase tracking-widest font-bold">Room Type</span>
                </div>
                <p className="text-navy font-bold">Presidential Suite</p>
                <p className="text-xs text-gray-400 mt-1">Browse Rooms</p>
              </div>

              {/* Submit */}
              <div className="p-4 flex items-center justify-center">
                <button className="w-full h-full bg-gold hover:bg-gold-dark text-white font-bold py-6 px-8 rounded-xl transition-all shadow-lg hover:shadow-gold/20 flex flex-col items-center justify-center gap-1 group">
                  <span className="text-lg uppercase tracking-wider">Check Availability</span>
                  <span className="text-[10px] opacity-70 group-hover:opacity-100 transition-opacity">Best Price Guaranteed</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              "Free Cancellation",
              "Instant Confirmation",
              "No Booking Fees",
              "Secure Payment"
            ].map((text, i) => (
              <motion.div 
                key={text}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                className="flex items-center gap-2 text-white/60 text-sm"
              >
                <CheckCircle size={16} className="text-gold" />
                {text}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
