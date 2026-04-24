import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Utensils, Clock, MapPin } from 'lucide-react';

const stats = [
  { label: "Luxury Suites", value: "50+" },
  { label: "Happy Guests", value: "10k+" },
  { label: "Service Staff", value: "100+" },
  { label: "Star Rating", value: "5.0" }
];

const features = [
  { icon: <MapPin size={24} />, title: "Prime Location", desc: "Situated in the heart of Ijebu Ode for ultimate convenience." },
  { icon: <Shield size={24} />, title: "Secure Stay", desc: "24/7 professional security and surveillance for your peace of mind." },
  { icon: <Clock size={24} />, title: "24/7 Service", desc: "Round-the-clock room service and concierge at your beck and call." },
  { icon: <Utensils size={24} />, title: "Premium Dining", desc: "A sophisticated culinary experience featuring local and intercontinental flavors." }
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000" 
                alt="Hotel Interior" 
                className="w-full h-[600px] object-cover"
              />
            </div>
            {/* Gold Accent Box */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold/10 -z-0 rounded-full blur-3xl"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border-l-4 border-t-4 border-gold rounded-tl-3xl"></div>
          </motion.div>

          {/* Content Side */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-medium uppercase tracking-[0.3em] text-sm">Welcome to Tahab</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy mt-4 mb-6 leading-tight">
                Where Every Stay <br />
                <span className="text-gold italic">Tells a Story</span>
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-sm md:text-base lg:text-lg">
                Tahab Hotel and Suites is more than just a place to sleep. It's a sanctuary 
                crafted for those who appreciate the finer things in life. Located in the 
                vibrant heart of Ijebu Ode, we blend local warmth with international luxury standards.
              </p>

              {/* Feature Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {features.map((item, i) => (
                  <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors group">
                    <div className="text-gold group-hover:scale-110 transition-transform">{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-navy text-base md:text-lg">{item.title}</h4>
                      <p className="text-xs md:text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-gray-100">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-navy">{stat.value}</p>
                    <p className="text-[10px] md:text-xs text-gold uppercase tracking-widest mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
