import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, User as UserIcon, LogOut, Search, Sparkles, Gamepad2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getAIRecommendations } from '../services/geminiService';

export default function Navbar() {
  const { cart, user, logout, games } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleAISearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    const recommendedIds = await getAIRecommendations(searchQuery, games);
    setIsSearching(false);
    
    if (recommendedIds.length > 0) {
       navigate('/shop', { state: { filterIds: recommendedIds, query: searchQuery } });
    } else {
       navigate('/shop');
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel border-b border-gaming-neon-blue/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-gaming-neon-blue/10 rounded-lg border border-gaming-neon-blue/30 group-hover:border-gaming-neon-blue/80 transition-all">
                <Gamepad2 className="w-6 h-6 text-gaming-neon-blue group-hover:text-gaming-neon-purple transition-colors" />
              </div>
              <span className="text-2xl font-display font-black tracking-wider text-white group-hover:text-glow transition-all">
                NEXUS
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link to="/" className="text-gray-300 hover:text-gaming-neon-blue px-3 py-2 text-sm font-bold tracking-widest transition-all hover:text-glow">HOME</Link>
              <Link to="/shop" className="text-gray-300 hover:text-gaming-neon-purple px-3 py-2 text-sm font-bold tracking-widest transition-all hover:text-glow">STORE</Link>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:block flex-1 max-w-md mx-8">
            <form onSubmit={handleAISearch} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-gaming-neon-blue to-gaming-neon-purple rounded-full opacity-0 group-hover:opacity-20 transition-opacity blur"></div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ask AI..."
                className="w-full bg-gaming-panel/80 border border-gaming-neon-blue/20 rounded-full py-2 pl-10 pr-12 text-sm text-white focus:outline-none focus:border-gaming-neon-blue focus:ring-1 focus:ring-gaming-neon-blue transition-all placeholder-gray-500"
              />
              <Search className="w-4 h-4 text-gaming-neon-blue absolute left-3 top-1/2 -translate-y-1/2" />
              <button 
                type="submit" 
                disabled={isSearching}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-gaming-neon-blue/10 rounded-full text-gaming-neon-blue hover:bg-gaming-neon-blue hover:text-black transition-all"
              >
                 <Sparkles className={`w-3 h-3 ${isSearching ? 'animate-spin' : ''}`} />
              </button>
            </form>
          </div>

          {/* Right Icons */}
          <div className="hidden md:flex items-center gap-6">
             <Link to="/cart" className="relative group p-2 text-gray-300 hover:text-white transition-colors">
                <ShoppingCart className="w-6 h-6 group-hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-gaming-neon-pink rounded-full shadow-[0_0_10px_#FF007A]">
                    {cartCount}
                  </span>
                )}
             </Link>
             
             {user ? (
               <div className="flex items-center gap-4">
                 <Link to={user.role === 'admin' ? '/admin' : '/profile'} className="flex items-center gap-3 pl-4 border-l border-white/10">
                    <div className="relative">
                        <img src={user.avatar} alt="Profile" className="w-8 h-8 rounded-full border border-gaming-neon-blue" />
                        <div className="absolute inset-0 rounded-full shadow-[0_0_10px_#00C9FF] opacity-30"></div>
                    </div>
                    <span className="text-sm font-bold text-white hidden lg:block">{user.name}</span>
                 </Link>
                 <button onClick={logout} className="text-gray-400 hover:text-gaming-neon-pink transition-colors">
                    <LogOut className="w-5 h-5" />
                 </button>
               </div>
             ) : (
               <Link to="/login" className="flex items-center gap-2 text-sm font-bold text-gaming-neon-blue border border-gaming-neon-blue/50 px-5 py-2 rounded-full hover:bg-gaming-neon-blue hover:text-black hover:shadow-[0_0_15px_#00C9FF] transition-all">
                  <UserIcon className="w-4 h-4" /> LOGIN
               </Link>
             )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
             <Link to="/cart" className="mr-6 relative p-2 text-gray-300">
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-gaming-neon-pink rounded-full">
                    {cartCount}
                  </span>
                )}
             </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white">
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gaming-panel border-t border-white/10 glass-panel">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-gaming-neon-blue block px-3 py-2 rounded-md text-base font-bold font-display">HOME</Link>
            <Link to="/shop" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-gaming-neon-purple block px-3 py-2 rounded-md text-base font-bold font-display">STORE</Link>
            {!user && (
               <Link to="/login" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Login</Link>
            )}
            {user && (
               <>
                <Link to={user.role === 'admin' ? '/admin' : '/profile'} onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                   {user.role === 'admin' ? 'Admin Dashboard' : 'Profile'}
                </Link>
                <button onClick={() => { logout(); setIsOpen(false); }} className="w-full text-left text-gaming-neon-pink block px-3 py-2 rounded-md text-base font-medium">Logout</button>
               </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}