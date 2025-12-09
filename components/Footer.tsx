import React from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, Twitter, Facebook, Instagram, Youtube, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gaming-panel border-t border-white/5 pt-16 pb-8 relative overflow-hidden mt-auto">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gaming-neon-blue/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gaming-neon-purple/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Section */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group w-fit">
              <div className="p-2 bg-gaming-neon-blue/10 rounded-lg border border-gaming-neon-blue/30 group-hover:border-gaming-neon-blue/80 transition-all">
                <Gamepad2 className="w-6 h-6 text-gaming-neon-blue group-hover:text-gaming-neon-purple transition-colors" />
              </div>
              <span className="text-2xl font-display font-black tracking-wider text-white group-hover:text-glow transition-all">
                NEXUS
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              The premier destination for digital gaming. Experience the future of play with instant delivery, secure transactions, and a curated selection of AAA titles.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={Twitter} />
              <SocialIcon icon={Facebook} />
              <SocialIcon icon={Instagram} />
              <SocialIcon icon={Youtube} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-display font-bold text-lg mb-6 tracking-wide">EXPLORE</h3>
            <ul className="space-y-4">
              <FooterLink to="/shop">Store Catalog</FooterLink>
              <FooterLink to="/shop">New Releases</FooterLink>
              <FooterLink to="/shop">Trending Now</FooterLink>
              <FooterLink to="/cart">My Cart</FooterLink>
              <FooterLink to="/login">Account</FooterLink>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-display font-bold text-lg mb-6 tracking-wide">SUPPORT</h3>
            <ul className="space-y-4">
              <FooterLink to="#">Help Center</FooterLink>
              <FooterLink to="#">Terms of Service</FooterLink>
              <FooterLink to="#">Privacy Policy</FooterLink>
              <FooterLink to="#">Refund Policy</FooterLink>
              <li className="flex items-center gap-3 text-gray-400 text-sm pt-4 font-light">
                <Mail className="w-4 h-4 text-gaming-neon-blue" /> support@nexus.com
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-display font-bold text-lg mb-6 tracking-wide">STAY UPDATED</h3>
            <p className="text-gray-400 text-sm mb-4 font-light">Subscribe to our newsletter for exclusive drops and early access codes.</p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <div className="relative group">
                 <input 
                    type="email" 
                    placeholder="Enter email protocol..." 
                    className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-gaming-neon-purple focus:shadow-[0_0_15px_rgba(122,0,255,0.2)] transition-all placeholder-gray-600"
                 />
                 <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-gaming-neon-purple text-white rounded hover:bg-white hover:text-black transition-colors">
                    <ArrowRight className="w-4 h-4" />
                 </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs font-mono">
            © 2024 Nexus Gaming Inc. All rights reserved. 
          </p>
          <div className="flex gap-4 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
             {/* Simple visual representation of cards using divs for the mock since external images might break */}
             <div className="h-6 w-10 bg-white/10 rounded flex items-center justify-center text-[8px] font-bold text-white">VISA</div>
             <div className="h-6 w-10 bg-white/10 rounded flex items-center justify-center text-[8px] font-bold text-white">MC</div>
             <div className="h-6 w-10 bg-white/10 rounded flex items-center justify-center text-[8px] font-bold text-white">AMEX</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

const SocialIcon = ({ icon: Icon }: { icon: any }) => (
  <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-gaming-neon-blue hover:text-black transition-all hover:scale-110 border border-white/5 hover:border-gaming-neon-blue">
    <Icon className="w-5 h-5" />
  </a>
);

const FooterLink = ({ to, children }: { to: string, children: React.ReactNode }) => (
  <li>
    <Link to={to} className="text-gray-400 hover:text-white transition-all text-sm hover:pl-2 flex items-center gap-2 group font-light">
      <span className="w-1 h-1 bg-gaming-neon-blue rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
      {children}
    </Link>
  </li>
);
