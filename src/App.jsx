import React from 'react';
import { Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Highlights from './sections/Highlights';
import Rooms from './sections/Rooms';
import Facilities from './sections/Facilities';
import Events from './sections/Events';
import Gallery from './sections/Gallery';
import Booking from './sections/Booking';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Highlights />
        <Rooms />
        <Facilities />
        <Events />
        <Gallery />
        <Booking />
        <Contact />
      </main>
      <Footer />
      
      {/* Floating Action Button for Contact */}
      <motion.a
        href="tel:+2347043505550"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 bg-gold text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
      >
        <Phone size={24} />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 font-bold whitespace-nowrap">
          Call +234 704 350 5550
        </span>
      </motion.a>
    </div>
  );
}

export default App;
