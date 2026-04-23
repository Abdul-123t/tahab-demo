import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 relative"
          >
            <div className="absolute -top-6 -left-6 w-32 h-32 border-l-4 border-t-4 border-gold"></div>
            <img 
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000" 
              alt="Tahab Luxury Interior" 
              className="rounded-lg shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-4 border-b-4 border-navy"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:w-1/2"
          >
            <span className="section-subtitle">Our Heritage</span>
            <h2 className="section-title">The Pinnacle of <br />Ijebu Luxury</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Tahab Hotel and Suites represents a new era of hospitality in Ogun State. 
              Our vision was simple: to create a sanctuary where world-class service 
              meets the warmth of Nigerian culture.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Whether you are here for business in our boardroom or seeking relaxation in 
              our rooftop lounge, every detail has been curated to offer you a refined stay.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-gray-100">
              <div>
                <h4 className="text-3xl font-bold text-navy">24/7</h4>
                <p className="text-gray-500 text-sm">Concierge Service</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-navy">100%</h4>
                <p className="text-gray-500 text-sm">Privacy & Security</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
