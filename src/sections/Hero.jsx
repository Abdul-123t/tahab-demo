import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-navy-dark">
      {/* Immersive Parallax Background */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/70 via-navy-dark/40 to-navy-dark/80"></div>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="h-px w-8 bg-gold/50"></div>
              <span className="text-gold font-medium uppercase tracking-[0.4em] text-xs md:text-sm">
                Refined stays | Elevated spaces
              </span>
              <div className="h-px w-8 bg-gold/50"></div>
            </div>

            <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.1] tracking-tighter">
              A New Standard <br />
              <span className="text-gold italic font-light">of Hospitality</span>
            </h1>
            
            <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              Experience Ijebu Ode's most prestigious destination. 
              Bespoke service, curated interiors, and unforgettable moments.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(197, 160, 89, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gold text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs flex items-center gap-3 group transition-all"
              >
                Reserve Your Stay
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Gold Line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>
    </section>
  );
};

export default Hero;
