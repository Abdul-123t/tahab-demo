import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Heart, Mic, Users } from 'lucide-react';

const events = [
  { icon: <Briefcase size={22} />, title: "Corporate Meetings", desc: "State-of-the-art boardrooms for high-stakes executive sessions." },
  { icon: <Heart size={22} />, title: "Weddings & Galas", desc: "Elegant spaces for your most precious celebrations and milestones." },
  { icon: <Mic size={22} />, title: "Seminars & Workshops", desc: "Fully equipped halls with premium audio-visual capabilities." },
  { icon: <Users size={22} />, title: "Social Gatherings", desc: "Bespoke service for private parties and networking events." }
];

const Events = () => {
  return (
    <section id="events" className="py-24 bg-navy-dark relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-medium uppercase tracking-[0.3em] text-xs md:text-sm">Events & Gatherings</span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6 md:mb-8 leading-tight">Host Your Next <br /><span className="text-gold font-light italic">Masterpiece</span></h2>
              <p className="text-white/60 mb-8 md:mb-10 leading-relaxed text-sm md:text-lg">
                Whether it's a corporate board meeting or a grand wedding celebration, 
                Tahab provides the perfect backdrop for moments that matter. 
                Our dedicated events team ensures every detail is flawless.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                {events.map((event, i) => (
                  <div key={event.title} className="flex gap-4 md:gap-5 group">
                    <div className="text-gold shrink-0 group-hover:scale-110 transition-transform">
                      {event.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1 md:mb-2 text-sm md:text-base">{event.title}</h4>
                      <p className="text-white/40 text-xs leading-relaxed">{event.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="mt-10 md:mt-12 bg-transparent border border-gold text-gold hover:bg-gold hover:text-navy px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-[10px] md:text-xs transition-all w-full md:w-auto">
                Enquire About Events
              </button>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative order-1 lg:order-2 mb-10 lg:mb-0"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-auto lg:h-[600px]">
              <img 
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800" 
                alt="Event Hall" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-navy-dark/20"></div>
            </div>
            {/* Floating Detail Card */}
            <div className="absolute -bottom-4 -left-4 bg-white p-6 md:p-8 rounded-2xl shadow-2xl z-20 hidden sm:block">
              <p className="text-gold font-bold text-2xl md:text-3xl lg:text-4xl mb-1">200+</p>
              <p className="text-navy font-medium text-xs md:text-sm uppercase tracking-widest">Guest Capacity</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Events;
