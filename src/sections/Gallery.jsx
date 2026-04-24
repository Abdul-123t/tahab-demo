import React from 'react';
import { motion } from 'framer-motion';

const images = [
  {
    url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800",
    title: "Grand Entrance",
    size: "col-span-2 row-span-2"
  },
  {
    url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
    title: "Poolside Luxury",
    size: "col-span-1 row-span-1"
  },
  {
    url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800",
    title: "Lobby Lounge",
    size: "col-span-1 row-span-1"
  },
  {
    url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800",
    title: "Fine Dining",
    size: "col-span-1 row-span-2"
  },
  {
    url: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=800",
    title: "Spa & Wellness",
    size: "col-span-1 row-span-1"
  }
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-gold font-medium uppercase tracking-[0.3em] text-sm">Visual Journey</span>
            <h2 className="text-4xl md:text-5xl font-bold text-navy mt-4 italic italic tracking-tight">The Luxe Gallery</h2>
          </div>
          <p className="text-gray-500 max-w-sm text-sm">
            A glimpse into the refined lifestyle that awaits you at Tahab. 
            Every corner is a masterpiece of design.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${img.size}`}
            >
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-navy-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold tracking-widest uppercase text-xs border border-white/40 px-4 py-2 rounded-full">
                  {img.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
