import React from 'react';
import { motion } from 'framer-motion';
import { Wine, Utensils, Users, Dumbbell, ArrowUpCircle, Shirt } from 'lucide-react';

const Highlights = () => {
  return (
    <section className="bg-navy-dark py-24 md:py-32 relative overflow-hidden">
      {/* Decorative Gold Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-gold/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Elegant Accent Line */}
          <div className="w-12 h-1 bg-gold mx-auto mb-10 rounded-full"></div>

          {/* Clean, Refined Quote */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white leading-[1.6] md:leading-[1.5] mb-20 tracking-wide">
            "Enjoy our rooftop lounge, restaurant, private & VIP lounges, gym, elevator access, and dry cleaning services, <br className="hidden md:block" />
            <span className="text-gold italic font-medium">all in one place.</span>"
          </h2>

          {/* Premium Glassmorphism Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            <div className="flex flex-col items-center justify-center gap-4 p-6 md:p-8 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-gold/30 transition-all group backdrop-blur-sm shadow-xl">
              <div className="text-gold group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
                <Wine size={32} strokeWidth={1.5} />
              </div>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/70 font-medium group-hover:text-gold transition-colors">Rooftop</span>
            </div>
            
            <div className="flex flex-col items-center justify-center gap-4 p-6 md:p-8 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-gold/30 transition-all group backdrop-blur-sm shadow-xl">
              <div className="text-gold group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
                <Utensils size={32} strokeWidth={1.5} />
              </div>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/70 font-medium group-hover:text-gold transition-colors">Dining</span>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 p-6 md:p-8 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-gold/30 transition-all group backdrop-blur-sm shadow-xl">
              <div className="text-gold group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
                <Users size={32} strokeWidth={1.5} />
              </div>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/70 font-medium group-hover:text-gold transition-colors">VIP</span>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 p-6 md:p-8 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-gold/30 transition-all group backdrop-blur-sm shadow-xl">
              <div className="text-gold group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
                <Dumbbell size={32} strokeWidth={1.5} />
              </div>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/70 font-medium group-hover:text-gold transition-colors">Gym</span>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 p-6 md:p-8 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-gold/30 transition-all group backdrop-blur-sm shadow-xl">
              <div className="text-gold group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
                <ArrowUpCircle size={32} strokeWidth={1.5} />
              </div>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/70 font-medium group-hover:text-gold transition-colors">Elevator</span>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 p-6 md:p-8 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-gold/30 transition-all group backdrop-blur-sm shadow-xl">
              <div className="text-gold group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
                <Shirt size={32} strokeWidth={1.5} />
              </div>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/70 font-medium group-hover:text-gold transition-colors">Laundry</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Highlights;
