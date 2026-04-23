import React from 'react';
import { motion } from 'framer-motion';

const rooms = [
  {
    title: "Standard Suite",
    price: "₦45,000 / night",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800",
    description: "Modern comfort for the frequent traveler, featuring premium bedding and high-speed Wi-Fi."
  },
  {
    title: "Executive Suite",
    price: "₦75,000 / night",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
    description: "Spacious living area with a dedicated workspace and luxury bathroom amenities."
  },
  {
    title: "Presidential Suite",
    price: "₦120,000 / night",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800",
    description: "The ultimate luxury experience. Multiple rooms, panoramic views, and exclusive VIP service."
  }
];

const Rooms = () => {
  return (
    <section id="rooms" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="section-subtitle">Accommodations</span>
          <h2 className="section-title">Rooms & Suites</h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {rooms.map((room, i) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={room.image} 
                  alt={room.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-navy text-white px-4 py-1 rounded-full text-sm font-bold">
                  {room.price}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-navy mb-3">{room.title}</h3>
                <p className="text-gray-600 mb-6 line-clamp-2">{room.description}</p>
                <button className="text-gold font-bold flex items-center gap-2 hover:gap-4 transition-all duration-300">
                  View Details 
                  <span className="text-xl">→</span>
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
