import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Car, Train } from 'lucide-react';

const Location = () => {
  return (
    <section id="location" className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Content Side */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-medium uppercase tracking-[0.3em] text-sm">Find Us</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy mt-4 mb-8">Prime Location in <br /><span className="text-gold font-light tracking-tighter">Ijebu Ode</span></h2>
              
              <div className="space-y-8">
                <div className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="bg-gold/10 p-4 rounded-xl text-gold h-fit"><MapPin size={24} /></div>
                  <div>
                    <h4 className="font-bold text-navy text-lg md:text-xl mb-1">Tahab Hotel & Suites</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      Ijebu Ode, Ogun State, Nigeria.<br />
                      Strategically located for both business travelers and leisure seekers.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Car size={18} className="text-gold" />
                    <span>Ample Private Parking</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Navigation size={18} className="text-gold" />
                    <span>Easy Highway Access</span>
                  </div>
                </div>

                <button className="btn-primary flex items-center justify-center gap-3 w-full md:w-auto">
                  <Navigation size={20} />
                  Get Directions
                </button>
              </div>
            </motion.div>
          </div>

          {/* Map Placeholder Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full h-[500px] rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-white"
          >
            {/* Visual Placeholder for Map */}
            <div 
              className="absolute inset-0 bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-1000"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200')` }}
            ></div>
            <div className="absolute inset-0 bg-navy-dark/20 pointer-events-none"></div>
            
            {/* Map Pin UI */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="absolute -inset-4 bg-gold rounded-full animate-ping opacity-40"></div>
                <div className="relative bg-gold p-4 rounded-full shadow-2xl text-white">
                  <MapPin size={32} />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Location;
