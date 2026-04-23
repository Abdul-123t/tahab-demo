import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Utensils, Wine, Users, Coffee } from 'lucide-react';

const facilities = [
  { 
    name: "Rooftop lounge", 
    image: "https://images.unsplash.com/photo-1621275471769-e6aa344546d5?auto=format&fit=crop&q=80&w=800",
    fallback: "/assets/rooftop.png",
    icon: <Wine size={20} />,
    desc: "Tahab's signature garden-style rooftop featuring our iconic white tiered fountain, artificial turf, and elegant cabanas." 
  },
  { 
    name: "Restaurant", 
    image: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&q=80&w=800",
    icon: <Utensils size={20} />,
    desc: "A sophisticated dining experience featuring our gourmet buffet and refined interior for the perfect meal." 
  },
  { 
    name: "Gym", 
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
    icon: <Dumbbell size={20} />,
    desc: "State-of-the-art equipment for your daily wellness routine." 
  },
  { 
    name: "Private lounges", 
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
    icon: <Users size={20} />,
    desc: "An exclusive sanctuary for discrete meetings and relaxation." 
  },
  { 
    name: "Boardroom", 
    image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800",
    icon: <Coffee size={20} />,
    desc: "High-tech spaces designed for seamless business productivity." 
  }
];

const Facilities = () => {
  return (
    <section id="facilities" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="section-subtitle">The Experience</span>
          <h2 className="section-title">World-Class Amenities</h2>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4">
            From sunrise workouts to sunset cocktails, discover spaces 
            meticulously designed for your absolute comfort.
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
              className="relative h-[450px] rounded-3xl overflow-hidden group cursor-pointer bg-navy-dark"
            >
              {/* Background Image with Fallback Logic */}
              <img 
                src={f.image} 
                alt={f.name} 
                loading="lazy"
                onError={(e) => {
                  if (f.fallback) {
                    e.target.src = f.fallback;
                  } else {
                    e.target.src = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000";
                  }
                }}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
              
              {/* Gold Border on Hover */}
              <div className="absolute inset-4 border border-gold/0 group-hover:border-gold/50 rounded-2xl transition-all duration-500 pointer-events-none"></div>

              {/* Content */}
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <div className="flex items-center gap-3 mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="bg-gold p-2 rounded-lg text-white">
                    {f.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">{f.name}</h3>
                </div>
                <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
