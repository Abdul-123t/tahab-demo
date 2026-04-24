import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Utensils, Wine, Users, Coffee, ArrowRight, Shirt } from 'lucide-react';

const facilities = [
  { 
    name: "Rooftop lounge", 
    image: "https://images.unsplash.com/photo-1621275471769-e6aa344546d5?auto=format&fit=crop&q=80&w=800",
    icon: <Wine size={20} />,
    desc: "Tahab's signature garden-style rooftop featuring our iconic white tiered fountain and panoramic views.",
    cta: "Reserve a Table"
  },
  { 
    name: "Boardroom", 
    image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800",
    icon: <Coffee size={20} />,
    desc: "High-tech spaces designed for seamless business productivity and executive meetings.",
    cta: "Book Meeting"
  },
  { 
    name: "Restaurant", 
    image: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&q=80&w=800",
    icon: <Utensils size={20} />,
    desc: "A sophisticated dining experience featuring our gourmet buffet and refined local flavors.",
    cta: "View Menu"
  },
  { 
    name: "Private lounges", 
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
    icon: <Users size={20} />,
    desc: "An exclusive sanctuary for discrete meetings, relaxation, and VIP networking.",
    cta: "VIP Access"
  },
  { 
    name: "Gym", 
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
    icon: <Dumbbell size={20} />,
    desc: "State-of-the-art equipment for your daily wellness and fitness routine.",
    cta: "Start Workout"
  },
  { 
    name: "Dry Cleaning & Laundry", 
    image: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&q=80&w=800",
    icon: <Shirt size={20} />,
    desc: "Premium, same-day laundry and dry cleaning services to keep you looking your best.",
    cta: "Request Service"
  }
];

const Facilities = () => {
  return (
    <section id="facilities" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-gold font-medium uppercase tracking-[0.3em] text-sm">Elevated Spaces</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy mt-4">Our <span className="text-gold">Facilities</span></h2>
          </div>
          <p className="text-gray-500 max-w-sm text-sm italic">
            World-class amenities designed to cater to your every need, 
            from business to leisure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((f, i) => (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative h-[500px] rounded-[2rem] overflow-hidden group cursor-pointer bg-navy-dark"
            >
              <img 
                src={f.image} 
                alt={f.name} 
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-50"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/20 to-transparent"></div>

              {/* Content */}
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <div className="bg-gold/20 w-12 h-12 rounded-xl flex items-center justify-center text-gold mb-6 backdrop-blur-sm">
                  {f.icon}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">{f.name}</h3>
                <p className="text-white/60 text-sm mb-8 line-clamp-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {f.desc}
                </p>
                <div className="flex items-center gap-2 text-gold font-bold uppercase tracking-widest text-xs group/btn">
                  {f.cta}
                  <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
