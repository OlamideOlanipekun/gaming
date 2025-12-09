import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Heart } from 'lucide-react';
import { Game } from '../types';
import { useStore } from '../context/StoreContext';

interface GameCardProps {
  game: Game;
}

export default function GameCard({ game }: GameCardProps) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWishlisted = wishlist.includes(game.id);

  return (
    <div className="group relative bg-gaming-panel rounded-3xl overflow-hidden border border-white/5 card-hover-effect">
      
      {/* Glow Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-gaming-neon-blue/0 to-gaming-neon-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />

      {/* Discount Badge */}
      {game.discountPrice && (
        <div className="absolute top-0 left-0 z-20 bg-gaming-neon-pink text-white text-xs font-black px-4 py-2 rounded-br-2xl shadow-[0_0_10px_#FF007A]">
          -{Math.round(((game.price - game.discountPrice) / game.price) * 100)}%
        </div>
      )}

      {/* Platform Badge */}
      <div className="absolute top-3 right-3 z-20 bg-black/80 backdrop-blur-md text-gaming-neon-blue border border-gaming-neon-blue/30 text-[10px] uppercase font-bold px-3 py-1.5 rounded-full">
        {game.platform}
      </div>

      <div className="relative aspect-[3/4] overflow-hidden z-10">
        <img 
          src={game.coverImage} 
          alt={game.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 rounded-t-3xl"
        />
        {/* Overlay Action */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 backdrop-blur-[2px]">
          <button 
            onClick={() => addToCart(game)}
            className="bg-transparent border border-gaming-neon-blue text-gaming-neon-blue hover:bg-gaming-neon-blue hover:text-black font-bold py-3 px-8 rounded-full shadow-[0_0_15px_rgba(0,201,255,0.3)] transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" /> ADD TO CART
          </button>
          <Link 
            to={`/game/${game.id}`}
            className="text-white hover:text-gaming-neon-purple text-sm font-bold tracking-widest border-b border-transparent hover:border-gaming-neon-purple transition-all transform translate-y-4 group-hover:translate-y-0 duration-500 delay-75"
          >
            DETAILS
          </Link>
        </div>
      </div>

      <div className="p-5 relative z-10 bg-gaming-panel border-t border-white/5">
        <div className="flex items-start justify-between mb-2">
            <Link to={`/game/${game.id}`} className="hover:text-gaming-neon-blue transition-colors block w-full">
                <h3 className="font-display font-bold text-lg leading-tight text-white truncate pr-2 group-hover:text-glow">{game.title}</h3>
            </Link>
            <button 
                onClick={() => toggleWishlist(game.id)}
                className={`transition-all hover:scale-110 ${isWishlisted ? 'text-gaming-neon-pink fill-gaming-neon-pink drop-shadow-[0_0_5px_#FF007A]' : 'text-gray-600 hover:text-white'}`}
            >
                <Heart className="w-5 h-5" fill={isWishlisted ? "currentColor" : "none"} />
            </button>
        </div>

        <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1 bg-black/30 px-3 py-1 rounded-full border border-white/5">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-bold text-gray-300">{game.rating}</span>
            </div>
            <div className="text-right">
                {game.discountPrice ? (
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 line-through">${game.price}</span>
                        <span className="text-lg font-display font-bold text-gaming-neon-blue drop-shadow-[0_0_5px_rgba(0,201,255,0.5)]">${game.discountPrice}</span>
                    </div>
                ) : (
                    <span className="text-lg font-display font-bold text-white">${game.price === 0 ? 'FREE' : game.price}</span>
                )}
            </div>
        </div>
      </div>
    </div>
  );
}