import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, Zap, Clock, PlayCircle, Star, Gamepad2, Monitor, Smartphone, ChevronLeft, ChevronRight, Disc, Shield, Hexagon, Ghost, Crosshair } from 'lucide-react';
import GameCard from '../components/GameCard';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../constants';
import { Game } from '../types';

// Expanded Platform Brand Logos with Icons for placeholder visuals
const BRANDS = [
  { name: 'PLAYSTATION', color: 'text-blue-400', icon: Gamepad2 },
  { name: 'XBOX STUDIOS', color: 'text-green-500', icon: Disc },
  { name: 'UBISOFT', color: 'text-blue-500', icon: Hexagon },
  { name: 'EA GAMES', color: 'text-red-500', icon: Zap },
  { name: 'ACTIVISION', color: 'text-gray-400', icon: Crosshair },
  { name: 'BETHESDA', color: 'text-white', icon: Shield },
  { name: 'CAPCOM', color: 'text-yellow-500', icon: Ghost },
  { name: 'SQUARE ENIX', color: 'text-red-400', icon: Star },
  { name: 'NINTENDO', color: 'text-red-600', icon: Gamepad2 },
  { name: 'ROCKSTAR', color: 'text-yellow-400', icon: Star },
  { name: 'VALVE', color: 'text-gray-300', icon: Monitor },
  { name: 'SEGA', color: 'text-blue-400', icon: Zap },
  { name: 'BANDAI NAMCO', color: 'text-orange-500', icon: Trophy },
  { name: 'KONAMI', color: 'text-red-600', icon: Hexagon },
  { name: 'CD PROJEKT', color: 'text-yellow-500', icon: Shield },
];

const PlatformSwiper = ({ title, icon: Icon, games, colorClass }: { title: string, icon: any, games: Game[], colorClass: string }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const current = scrollRef.current;
      const scrollAmount = 300;
      current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="py-12 border-b border-white/5 bg-gradient-to-r from-gaming-dark to-[#08090c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div className="flex items-center gap-3">
             <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 ${colorClass}`}>
                <Icon className="w-6 h-6" />
             </div>
             <h2 className="text-2xl md:text-3xl font-display font-bold text-white tracking-wide">{title}</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => scroll('left')} className="p-3 rounded-full border border-white/10 hover:bg-white/10 hover:text-white text-gray-400 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => scroll('right')} className="p-3 rounded-full border border-white/10 hover:bg-white/10 hover:text-white text-gray-400 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-8 snap-x snap-mandatory"
        >
          {games.map(game => (
            <div key={game.id} className="min-w-[260px] md:min-w-[280px] snap-start">
               <GameCard game={game} />
            </div>
          ))}
          {/* View All Card */}
          <div className="min-w-[200px] flex items-center justify-center snap-start">
             <Link to="/shop" className="group flex flex-col items-center gap-3 text-gray-500 hover:text-white transition-colors">
                <div className="w-16 h-16 rounded-full border-2 border-white/10 flex items-center justify-center group-hover:border-gaming-neon-blue group-hover:bg-gaming-neon-blue/10 transition-all">
                  <ArrowRight className="w-6 h-6" />
                </div>
                <span className="font-bold text-sm tracking-widest">VIEW ALL</span>
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  const { games } = useStore();
  
  // Data Slicing
  const trendingGames = games.filter(g => g.isTrending).slice(0, 4);
  const newReleases = games.filter(g => g.isNew).slice(0, 4);
  const topRated = games.filter(g => g.rating >= 4.8).slice(0, 4);
  
  // Platform specific data
  const psGames = games.filter(g => g.platform === 'PS5' || (g.platform === 'PC' && g.rating > 4.5)).slice(0, 6);
  const xboxGames = games.filter(g => g.platform === 'Xbox' || g.genre === 'Shooter' || g.genre === 'Racing').slice(0, 6);
  const pcGames = games.filter(g => g.platform === 'PC').slice(0, 6);

  return (
    <div className="min-h-screen bg-gaming-dark overflow-x-hidden">
      {/* Cinematic Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        {/* Background Layer with Parallax feel */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-60"></div>
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-gaming-dark via-gaming-dark/70 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-gaming-dark via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gaming-neon-blue/5 mix-blend-overlay"></div>
        </div>

        {/* Floating Elements (Decorative) */}
        <div className="absolute top-1/4 right-[10%] w-64 h-64 bg-gaming-neon-purple/20 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 left-[10%] w-96 h-96 bg-gaming-neon-blue/10 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6 animate-fade-in-up">
               <span className="inline-block py-1 px-3 rounded-full border border-gaming-neon-blue/50 text-gaming-neon-blue text-xs font-bold tracking-[0.2em] bg-gaming-neon-blue/10 backdrop-blur-md">
                 SEASON 2.0 LIVE
               </span>
               <div className="h-px w-20 bg-gradient-to-r from-gaming-neon-blue to-transparent"></div>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-display font-black text-white mb-6 leading-tight drop-shadow-[0_0_20px_rgba(0,0,0,0.8)]">
              LEVEL UP <br/>
              <span className="text-transparent bg-clip-text bg-neon-gradient text-glow">YOUR REALITY</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl font-light leading-relaxed border-l-2 border-gaming-neon-purple pl-6">
              Experience the next generation of gaming. Immersive worlds, razor-sharp graphics, and stories that define a generation.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <Link to="/shop" className="group relative px-8 py-4 bg-transparent border border-gaming-neon-blue text-white font-bold rounded-full overflow-hidden transition-all hover:shadow-[0_0_20px_#00C9FF]">
                <div className="absolute inset-0 w-full h-full bg-gaming-neon-blue/20 group-hover:bg-gaming-neon-blue transition-all duration-300 transform -translate-x-full group-hover:translate-x-0"></div>
                <span className="relative flex items-center gap-3 group-hover:text-black transition-colors z-10 font-display tracking-wider">
                  START BROWSING <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
              
              <button className="flex items-center gap-3 text-white hover:text-gaming-neon-pink transition-colors font-bold tracking-wider group">
                <PlayCircle className="w-12 h-12 group-hover:drop-shadow-[0_0_10px_#FF007A] transition-all" strokeWidth={1.5} />
                <span className="group-hover:text-glow">WATCH TRAILER</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories - Holographic Style */}
      <section className="py-20 bg-gaming-dark relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="glass-panel p-8 rounded-3xl border-t border-gaming-neon-blue/30 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]">
              <h2 className="text-xl font-display font-bold text-white mb-8 flex items-center gap-2">
                <Zap className="text-gaming-neon-blue" /> BROWSE BY GENRE
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {CATEGORIES.slice(0, 6).map(cat => (
                    <Link to={`/shop?cat=${cat.id}`} key={cat.id} className="group relative p-6 rounded-2xl border border-white/5 bg-gaming-panel hover:border-gaming-neon-purple transition-all overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-gaming-neon-purple/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <span className="relative z-10 font-bold text-gray-400 group-hover:text-white block text-center uppercase tracking-widest text-sm group-hover:text-glow transition-all">{cat.name}</span>
                    </Link>
                  ))}
              </div>
           </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-12 bg-gaming-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gaming-neon-blue/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-gaming-neon-pink font-bold tracking-widest text-sm">HOT RIGHT NOW</span>
              <h2 className="text-4xl font-display font-black text-white flex items-center gap-3 mt-2 text-shadow-lg">
                <Trophy className="text-gaming-neon-blue w-8 h-8" /> TRENDING TITLES
              </h2>
            </div>
            <Link to="/shop" className="text-gaming-neon-blue hover:text-white transition-colors text-sm font-bold tracking-widest border-b border-gaming-neon-blue hover:border-white pb-1">VIEW ALL GAMES</Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trendingGames.map(game => (
              <React.Fragment key={game.id}>
                <GameCard game={game} />
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Swipers */}
      <PlatformSwiper 
        title="PLAYSTATION ZONE" 
        icon={Gamepad2} 
        games={psGames} 
        colorClass="text-blue-400" 
      />
      
      <PlatformSwiper 
        title="XBOX LOUNGE" 
        icon={Disc} 
        games={xboxGames} 
        colorClass="text-green-500" 
      />
      
      <PlatformSwiper 
        title="PC MASTER RACE" 
        icon={Monitor} 
        games={pcGames} 
        colorClass="text-purple-500" 
      />

      {/* Banner / Mid-Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=2665&auto=format&fit=crop')] bg-cover bg-fixed bg-center opacity-40 grayscale"></div>
        <div className="absolute inset-0 bg-gaming-neon-purple/20 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-gaming-dark to-transparent"></div>
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
            <h2 className="text-5xl font-display font-black text-white mb-6 drop-shadow-[0_0_15px_rgba(122,0,255,0.8)]">
                JOIN THE ELITE
            </h2>
            <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
                Unlock exclusive rewards, early access to demos, and a community that never sleeps. The future is waiting.
            </p>
            <button className="bg-gaming-neon-purple hover:bg-white hover:text-black text-white font-bold py-4 px-10 rounded-full shadow-[0_0_20px_#7A00FF] transition-all transform hover:scale-105">
                GET STARTED FREE
            </button>
        </div>
      </section>
      
      {/* Top Rated Section */}
      <section className="py-20 bg-[#0B0C10] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex justify-between items-end mb-12">
             <div>
              <span className="text-yellow-400 font-bold tracking-widest text-sm">CRITICALLY ACCLAIMED</span>
              <h2 className="text-4xl font-display font-black text-white flex items-center gap-3 mt-2">
                <Star className="text-yellow-400 fill-yellow-400 w-8 h-8" /> HALL OF FAME
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {topRated.map(game => (
                <React.Fragment key={game.id}>
                  <GameCard game={game} />
                </React.Fragment>
             ))}
          </div>
        </div>
      </section>

      {/* New Releases */}
      <section className="py-20 bg-[#08090c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
             <div>
              <span className="text-gaming-neon-blue font-bold tracking-widest text-sm">JUST ARRIVED</span>
              <h2 className="text-4xl font-display font-black text-white flex items-center gap-3 mt-2">
                <Clock className="text-gaming-neon-purple w-8 h-8" /> NEW RELEASES
              </h2>
            </div>
            <Link to="/shop" className="text-gray-400 hover:text-white transition-colors text-sm font-bold tracking-widest">VIEW CATALOG</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {newReleases.map(game => (
              <React.Fragment key={game.id}>
                <GameCard game={game} />
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Our Brands / Publishers */}
      <section className="py-16 bg-gradient-to-b from-[#08090c] to-gaming-panel border-t border-white/5 relative z-10">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-gray-500 font-bold text-sm tracking-[0.2em] mb-8 uppercase text-center md:text-left flex items-center gap-3 justify-center md:justify-start">
               <Shield className="w-4 h-4 text-gaming-neon-blue" />
               OUR BRANDS & PARTNERS
            </h3>
            
            <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar snap-x snap-mandatory">
               {BRANDS.map((brand, idx) => (
                  <div key={idx} className="snap-start flex-shrink-0 w-48 h-24 bg-white/5 rounded-2xl border border-white/5 flex flex-col items-center justify-center gap-2 hover:bg-white/10 hover:border-gaming-neon-purple/50 transition-all cursor-pointer group relative overflow-hidden">
                     <div className="absolute inset-0 bg-gradient-to-tr from-gaming-neon-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                     <brand.icon className={`w-6 h-6 ${brand.color} opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all relative z-10`} />
                     <span className={`font-display font-black text-lg tracking-wider ${brand.color} opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all relative z-10`}>
                        {brand.name}
                     </span>
                  </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}