import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Coffee, Wind, Tv } from 'lucide-react';

const rooms = [
  {
    title: "Standard Suite",
    price: "₦45,000",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=600",
    description: "Modern comfort for the frequent traveler, featuring premium bedding and high-speed connectivity.",
    amenities: [<Wifi size={16} />, <Wind size={16} />, <Tv size={16} />]
  },
  {
    title: "Executive Suite",
    price: "₦75,000",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600",
    description: "Spacious living area with a dedicated workspace and luxury bathroom amenities.",
    amenities: [<Wifi size={16} />, <Wind size={16} />, <Coffee size={16} />, <Tv size={16} />]
  },
  {
    title: "Presidential Suite",
    price: "₦120,000",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=600",
    description: "The ultimate luxury experience. Multiple rooms, panoramic views, and exclusive VIP service.",
    amenities: [<Wifi size={16} />, <Wind size={16} />, <Coffee size={16} />, <Tv size={16} />]
  }
];

const Rooms = () => {
  return (
    <section id="rooms" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-medium uppercase tracking-[0.3em] text-sm"
          >
            Accommodations
          </motion.span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-navy mt-4 tracking-tight">Rooms & <span className="text-gold">Suites</span></h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto italic text-sm md:text-base">Designed for those who seek the extraordinary.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {rooms.map((room, i) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 group mx-auto max-w-sm md:max-w-none"
            >
              <div className="relative h-64 md:h-72 overflow-hidden">
                <img 
                  src={room.image} 
                  alt={room.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 md:top-6 right-4 md:right-6 bg-white/90 backdrop-blur-md text-navy px-4 py-2 rounded-full text-xs md:text-sm font-bold shadow-lg">
                  <span className="text-gold mr-1">from</span> {room.price}
                </div>
              </div>
              <div className="p-6 md:p-8">
                <div className="flex gap-3 mb-4 text-gray-400">
                  {room.amenities.map((icon, idx) => (
                    <div key={idx} className="hover:text-gold transition-colors">{icon}</div>
                  ))}
                </div>
                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-navy mb-3">{room.title}</h3>
                <p className="text-gray-500 mb-8 text-xs md:text-sm leading-relaxed">{room.description}</p>
                <button className="w-full py-4 border border-gold text-gold font-bold rounded-xl hover:bg-gold hover:text-white transition-all duration-300 uppercase tracking-widest text-[10px] md:text-xs">
                  Book This Room
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
