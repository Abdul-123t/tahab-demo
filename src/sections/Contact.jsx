import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-gold font-medium uppercase tracking-[0.3em] text-sm">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy mt-4">We're Here <span className="text-gold italic font-light">For You</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="bg-gray-50 p-10 rounded-[2.5rem] space-y-10 border border-gray-100">
              <div className="flex items-start gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-sm text-gold"><MapPin size={24} /></div>
                <div>
                  <h4 className="font-bold text-navy text-xl mb-1">Our Location</h4>
                  <p className="text-gray-500 leading-relaxed">Ijebu Ode, Ogun State, Nigeria. <br />The heart of hospitality.</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-sm text-gold"><Phone size={24} /></div>
                <div>
                  <h4 className="font-bold text-navy text-xl mb-1">Call Us Directly</h4>
                  <p className="text-gray-500 font-medium">+234 704 350 5550</p>
                  <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">24/7 Front Desk Support</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-sm text-gold"><Mail size={24} /></div>
                <div>
                  <h4 className="font-bold text-navy text-xl mb-1">Email Inquiry</h4>
                  <p className="text-gray-500">info@tahabhotel.com</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Integration - HUGE SELLING POINT */}
            <motion.a
              href="https://wa.me/2347043505550"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-between p-8 bg-[#25D366] text-white rounded-[2rem] shadow-xl hover:shadow-[#25D366]/20 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-full"><MessageSquare size={24} /></div>
                <div>
                  <h4 className="font-bold text-lg md:text-xl">Chat on WhatsApp</h4>
                  <p className="text-white/80 text-sm">Instant response from our team</p>
                </div>
              </div>
              <Send size={20} className="group-hover:translate-x-2 transition-transform" />
            </motion.a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-navy-dark p-10 md:p-12 rounded-[3rem] shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl"></div>
            
            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white/60 text-xs uppercase tracking-widest font-bold">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-gold outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-white/60 text-xs uppercase tracking-widest font-bold">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-gold outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-white/60 text-xs uppercase tracking-widest font-bold">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white/50 focus:border-gold outline-none transition-all">
                  <option>General Inquiry</option>
                  <option>Room Booking</option>
                  <option>Event Reservation</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-white/60 text-xs uppercase tracking-widest font-bold">Message</label>
                <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-gold outline-none transition-all h-32" placeholder="How can we help you?"></textarea>
              </div>
              <button className="btn-primary w-full py-5 rounded-xl text-lg tracking-[0.2em]">Send Message</button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
