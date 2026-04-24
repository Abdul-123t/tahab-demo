import React from 'react';
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight,
  Send
} from 'lucide-react';

const TikTokIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    width="18" 
    height="18" 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-navy-dark text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Branding & Newsletter */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tighter">TAHAB <span className="text-gold">HOTEL</span></h3>
              <p className="text-white/40 mt-4 text-sm leading-relaxed">
                Experience the pinnacle of hospitality in Ijebu Ode. 
                Refined stays, elevated spaces.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-gold font-bold text-sm uppercase tracking-widest">Newsletter</h4>
              <p className="text-white/60 text-xs">Get exclusive deals & updates</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="bg-white/5 border border-white/10 px-4 py-2 rounded-l-md w-full focus:outline-none focus:border-gold text-sm"
                />
                <button className="bg-gold text-white px-4 py-2 rounded-r-md hover:bg-gold-dark transition-all">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-gold font-bold mb-8 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: 'About Us', href: '#about' },
                { name: 'Rooms & Suites', href: '#rooms' },
                { name: 'Facilities', href: '#facilities' },
                { name: 'Dining', href: '#facilities' },
                { name: 'Contact', href: '#contact' },
                { name: 'Book Now', href: '#home' }
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/60 hover:text-gold flex items-center gap-2 transition-colors text-sm group">
                    <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Information */}
          <div>
            <h4 className="text-gold font-bold mb-8 uppercase tracking-widest text-sm">Contact Info</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="text-gold mt-1"><MapPin size={18} /></div>
                <p className="text-white/60 text-sm leading-relaxed">
                  Ijebu Ode, Ogun State,<br />Nigeria
                </p>
              </li>
              <li className="flex items-center gap-4">
                <div className="text-gold"><Phone size={18} /></div>
                <a href="tel:+2347043505550" className="text-white/60 hover:text-gold transition-colors text-sm">
                  +234 704 350 5550
                </a>
              </li>
              <li className="flex items-center gap-4">
                <div className="text-gold"><Mail size={18} /></div>
                <a href="mailto:info@tahabhotel.com" className="text-white/60 hover:text-gold transition-colors text-sm">
                  info@tahabhotel.com
                </a>
              </li>
              <li className="flex items-center gap-4">
                <div className="text-gold"><Clock size={18} /></div>
                <span className="text-white/60 text-sm">24/7 Front Desk</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
            <h4 className="text-gold font-bold mb-8 uppercase tracking-widest text-sm">Follow Us</h4>
            <div className="flex flex-wrap gap-4">
              {[
                { icon: <Instagram size={20} />, label: 'Instagram' },
                { icon: <Facebook size={20} />, label: 'Facebook' },
                { icon: <Twitter size={20} />, label: 'Twitter' },
                { icon: <TikTokIcon />, label: 'TikTok' }
              ].map((social) => (
                <a 
                  key={social.label}
                  href="#" 
                  className="bg-white/5 p-3 rounded-full hover:bg-gold hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-white/5">
              <p className="text-white/40 text-xs italic italic">"Refined stays | Elevated spaces"</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Legal */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-xs italic italic tracking-wider">
            © {new Date().getFullYear()} Tahab Hotel and Suites. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-white/30 hover:text-gold text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/30 hover:text-gold text-xs transition-colors">Terms & Conditions</a>
            <a href="#" className="text-white/30 hover:text-gold text-xs transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
