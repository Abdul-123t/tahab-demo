import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Olawale Johnson",
    role: "Business Traveler",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    text: "The boardroom facilities at Tahab are world-class. It's my go-to destination for high-stakes meetings in Ijebu Ode. Truly a refined experience.",
    rating: 5
  },
  {
    name: "Amara Okeke",
    role: "Family Vacation",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    text: "Our stay in the Presidential Suite was magical. The attention to detail and the warmth of the staff made us feel like royalty. We'll be back!",
    rating: 5
  },
  {
    name: "David Adeyemi",
    role: "Weekend Getaway",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    text: "The Rooftop Lounge is hands down the best spot in the city. Watching the sunset with a signature cocktail was the highlight of my trip.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-medium uppercase tracking-[0.3em] text-sm">Guest Stories</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mt-4">Voices of <span className="text-gold">Excellence</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-gray-50 p-10 rounded-3xl relative group hover:bg-navy-dark hover:text-white transition-all duration-500 shadow-sm"
            >
              <div className="absolute top-10 right-10 text-gold/20 group-hover:text-gold/40 transition-colors">
                <Quote size={40} />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>

              <p className="text-lg leading-relaxed mb-8 italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-14 h-14 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 border-2 border-gold/20"
                />
                <div>
                  <h4 className="font-bold text-navy group-hover:text-white transition-colors">{t.name}</h4>
                  <p className="text-sm text-gray-500 group-hover:text-white/60 transition-colors">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
