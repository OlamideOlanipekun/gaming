import React from 'react';
import { useParams } from 'react-router-dom';
import { ShoppingCart, Star, Heart, CheckCircle, Monitor, Gamepad, Smartphone, Share2, Cpu, HardDrive, Zap } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function GameDetails() {
  const { id } = useParams<{ id: string }>();
  const { games, addToCart, toggleWishlist, wishlist } = useStore();
  
  const game = games.find(g => g.id === id);
  
  if (!game) {
    return <div className="text-center text-white pt-20">Game not found</div>;
  }

  const isWishlisted = wishlist.includes(game.id);

  const getPlatformIcon = (p: string) => {
    switch(p) {
        case 'PC': return <Monitor className="w-5 h-5" />;
        case 'Mobile': return <Smartphone className="w-5 h-5" />;
        default: return <Gamepad className="w-5 h-5" />;
    }
  }

  // Mock Reviews
  const reviews = [
    { user: 'CyberNinja99', rating: 5, comment: 'Absolutely mind-blowing graphics. The best experience on next-gen consoles.' },
    { user: 'TacticalOps', rating: 4, comment: 'Great gameplay loop, but the story is a bit short. Multiplayer is fantastic though.' },
    { user: 'SimRacerX', rating: 5, comment: 'Physics are unmatched. A masterpiece of engineering.' },
  ];

  return (
    <div className="min-h-screen bg-gaming-dark">
      {/* Full Screen Cinematic Background */}
      <div className="fixed inset-0 z-0">
         <div className="absolute inset-0 bg-black/40 z-10"></div>
         <div className="absolute inset-0 bg-gradient-to-r from-gaming-dark via-gaming-dark/60 to-transparent z-10"></div>
         <img src={game.coverImage} className="w-full h-full object-cover opacity-80" alt="bg" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 min-h-screen flex flex-col justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16">
            
            {/* Left: Poster & Action (Mobile dominant, Desktop side) */}
            <div className="lg:col-span-4 hidden lg:block">
               <div className="rounded-3xl overflow-hidden border-2 border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative group">
                  <img src={game.coverImage} className="w-full object-cover aspect-[3/4]" alt={game.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-50"></div>
               </div>
            </div>

            {/* Right: Info Panel */}
            <div className="lg:col-span-8">
                <div className="glass-panel p-8 md:p-12 rounded-3xl border-l-4 border-l-gaming-neon-purple animate-fade-in-up">
                    <div className="flex items-center gap-4 mb-6">
                        <span className="bg-gaming-neon-blue/20 text-gaming-neon-blue px-4 py-1.5 rounded-full text-sm font-bold tracking-wider border border-gaming-neon-blue/30 shadow-[0_0_10px_rgba(0,201,255,0.2)]">
                            {game.genre}
                        </span>
                        <div className="flex items-center text-yellow-400 gap-1 font-bold bg-black/40 px-3 py-1.5 rounded-full border border-white/5">
                            <Star className="fill-current w-4 h-4" /> {game.rating}
                        </div>
                        <div className="flex items-center gap-2 text-gray-400 text-sm ml-auto">
                           {getPlatformIcon(game.platform)}
                           <span className="uppercase font-bold tracking-wider">{game.platform}</span>
                        </div>
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6 leading-tight drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)]">
                        {game.title}
                    </h1>

                    <p className="text-xl text-gray-300 leading-relaxed mb-10 font-light border-l-2 border-white/10 pl-6">
                        {game.description}
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-t border-white/10 pt-8">
                        <div>
                            {game.discountPrice ? (
                                <div className="flex items-end gap-3">
                                    <span className="text-5xl font-display font-black text-transparent bg-clip-text bg-neon-gradient filter drop-shadow-[0_0_10px_rgba(122,0,255,0.5)]">
                                        ${game.discountPrice}
                                    </span>
                                    <span className="text-xl text-gray-500 line-through mb-2 font-bold">${game.price}</span>
                                </div>
                            ) : (
                                <span className="text-5xl font-display font-black text-white">${game.price === 0 ? 'FREE' : game.price}</span>
                            )}
                            <div className="flex items-center gap-2 mt-2 text-green-400 text-sm font-bold uppercase tracking-wider">
                               <CheckCircle className="w-4 h-4" /> Instant Digital Delivery
                            </div>
                        </div>

                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <button 
                                onClick={() => toggleWishlist(game.id)}
                                className={`p-4 rounded-full border-2 transition-all ${isWishlisted ? 'border-gaming-neon-pink bg-gaming-neon-pink/10 text-gaming-neon-pink shadow-[0_0_15px_#FF007A]' : 'border-white/20 text-gray-300 hover:border-white hover:text-white'}`}
                            >
                                <Heart className="w-6 h-6" fill={isWishlisted ? "currentColor" : "none"} />
                            </button>
                            <button 
                                onClick={() => addToCart(game)}
                                className="flex-1 md:flex-none bg-gaming-neon-blue hover:bg-white hover:text-black text-black font-bold py-4 px-10 rounded-full flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(0,201,255,0.4)] transition-all transform hover:-translate-y-1"
                            >
                                <ShoppingCart className="w-5 h-5" /> ADD TO CART
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Additional Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* System Requirements / Features */}
            <div className="glass-panel p-8 rounded-3xl border border-white/5">
                <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
                    <Zap className="text-gaming-neon-blue" /> SYSTEM SPECS
                </h3>
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-white/5 p-3 rounded-2xl"><Cpu className="text-gaming-neon-purple w-6 h-6" /></div>
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase">Processor</p>
                            <p className="text-white font-mono">Intel Core i7-12700K / AMD Ryzen 7 5800X</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-white/5 p-3 rounded-2xl"><Monitor className="text-gaming-neon-blue w-6 h-6" /></div>
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase">Graphics</p>
                            <p className="text-white font-mono">NVIDIA RTX 4070 / AMD Radeon RX 7800 XT</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-white/5 p-3 rounded-2xl"><HardDrive className="text-gaming-neon-pink w-6 h-6" /></div>
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase">Storage</p>
                            <p className="text-white font-mono">85GB Available Space (SSD Required)</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reviews */}
            <div className="glass-panel p-8 rounded-3xl border border-white/5">
                <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
                    <Star className="text-yellow-400 fill-yellow-400" /> PLAYER FEEDBACK
                </h3>
                <div className="space-y-6">
                    {reviews.map((review, i) => (
                        <div key={i} className="bg-black/20 p-4 rounded-2xl border border-white/5">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-bold text-gaming-neon-blue text-sm">{review.user}</span>
                                <div className="flex text-yellow-400 text-xs">
                                    {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                                </div>
                            </div>
                            <p className="text-gray-300 text-sm italic">"{review.comment}"</p>
                        </div>
                    ))}
                    <button className="w-full py-3 border border-white/10 rounded-full text-gray-400 hover:text-white hover:border-white transition-colors text-sm font-bold uppercase tracking-wider">
                        Read All 12,402 Reviews
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}