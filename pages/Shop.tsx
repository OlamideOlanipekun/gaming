import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter, Grid, List, RefreshCw, Search } from 'lucide-react';
import GameCard from '../components/GameCard';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../constants';
import { Game } from '../types';

const PLATFORMS = ['PC', 'PS5', 'Xbox', 'Mobile'];

export default function Shop() {
  const { games } = useStore();
  const location = useLocation();
  
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  
  // Price Bracket State
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(100);
  
  const [filteredGames, setFilteredGames] = useState<Game[]>(games);
  
  // Check for AI search state
  const isAIResults = (location.state as any)?.filterIds?.length > 0;
  const aiQuery = (location.state as any)?.query;

  useEffect(() => {
    const state = location.state as { filterIds?: string[], query?: string };
    
    // 1. Determine Base Set (All games OR AI Recommendations)
    let result = games;
    if (state?.filterIds && state.filterIds.length > 0) {
      result = games.filter(g => state.filterIds!.includes(g.id));
    }

    // 2. Filter by Search Term (Title)
    if (searchTerm.trim()) {
      result = result.filter(g => g.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    // 3. Filter by Category (Genre)
    if (selectedCategory !== 'all') {
      const catName = CATEGORIES.find(c => c.id === selectedCategory)?.name;
      if (catName) result = result.filter(g => g.genre === catName);
    }

    // 4. Filter by Platform
    if (selectedPlatform !== 'all') {
      result = result.filter(g => g.platform === selectedPlatform);
    }

    // 5. Filter by Price Bracket
    result = result.filter(g => {
        const finalPrice = g.discountPrice ?? g.price;
        return finalPrice >= minPrice && finalPrice <= maxPrice;
    });

    setFilteredGames(result);
  }, [games, searchTerm, selectedCategory, selectedPlatform, minPrice, maxPrice, location.state]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedPlatform('all');
    setMinPrice(0);
    setMaxPrice(100);
  };

  return (
    <div className="min-h-screen bg-gaming-dark pt-12 pb-20 relative">
      {/* Background Ambience */}
      <div className="fixed top-20 left-0 w-96 h-96 bg-gaming-neon-blue/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-5xl font-display font-black text-white mb-4 tracking-tight">GAME STORE</h1>
            {isAIResults ? (
               <div className="flex items-center gap-2">
                 <p className="text-gaming-neon-blue font-mono border border-gaming-neon-blue/20 bg-gaming-neon-blue/5 inline-block px-4 py-2 rounded-full">
                    > System Query: "{aiQuery}" // Results Loaded
                 </p>
                 <button onClick={() => { window.history.replaceState({}, document.title); window.location.reload(); }} className="text-xs text-gray-500 hover:text-white underline">
                    Clear AI Context
                 </button>
               </div>
            ) : (
               <p className="text-gray-400 max-w-2xl text-lg font-light">
                  Browse our curated collection of digital titles. From AAA blockbusters to indie gems.
               </p>
            )}
          </div>
          
          <button 
            onClick={resetFilters}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors border border-white/10 px-6 py-3 rounded-full hover:border-gaming-neon-purple hover:bg-white/5"
          >
            <RefreshCw className="w-4 h-4" /> RESET FILTERS
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Futuristic Sidebar Filters */}
          <div className="w-full lg:w-72 flex-shrink-0 space-y-8">
             <div className="glass-panel p-6 rounded-3xl border-l-4 border-l-gaming-neon-blue">
                <div className="flex items-center gap-2 mb-6 text-gaming-neon-blue font-bold font-display tracking-wider">
                   <Filter className="w-4 h-4" /> SYSTEM FILTERS
                </div>

                {/* Search Filter */}
                <div className="mb-8">
                   <h3 className="text-white font-bold mb-4 text-xs uppercase tracking-widest border-b border-white/10 pb-2">Keywords</h3>
                   <div className="relative group">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 group-focus-within:text-gaming-neon-blue transition-colors" />
                      <input 
                         type="text" 
                         placeholder="Filter titles..." 
                         value={searchTerm}
                         onChange={(e) => setSearchTerm(e.target.value)}
                         className="w-full bg-black/40 border border-white/10 rounded-xl py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-gaming-neon-blue focus:shadow-[0_0_10px_rgba(0,201,255,0.2)] transition-all placeholder-gray-600"
                      />
                   </div>
                </div>
                
                {/* Platform Filter */}
                <div className="mb-8">
                   <h3 className="text-white font-bold mb-4 text-xs uppercase tracking-widest border-b border-white/10 pb-2">Platform</h3>
                   <div className="space-y-3">
                      <label className="flex items-center space-x-3 cursor-pointer group">
                         <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${selectedPlatform === 'all' ? 'border-gaming-neon-blue bg-gaming-neon-blue' : 'border-gray-600 group-hover:border-gaming-neon-blue'}`}>
                            {selectedPlatform === 'all' && <div className="w-2 h-2 bg-black rounded-full" />}
                         </div>
                         <input 
                           type="radio" 
                           name="platform" 
                           checked={selectedPlatform === 'all'}
                           onChange={() => setSelectedPlatform('all')}
                           className="hidden" 
                         />
                         <span className={`text-sm transition-colors ${selectedPlatform === 'all' ? 'text-white font-bold' : 'text-gray-400 group-hover:text-gaming-neon-blue'}`}>All Platforms</span>
                      </label>
                      {PLATFORMS.map(platform => (
                         <label key={platform} className="flex items-center space-x-3 cursor-pointer group">
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${selectedPlatform === platform ? 'border-gaming-neon-blue bg-gaming-neon-blue' : 'border-gray-600 group-hover:border-gaming-neon-blue'}`}>
                                {selectedPlatform === platform && <div className="w-2 h-2 bg-black rounded-full" />}
                            </div>
                           <input 
                             type="radio" 
                             name="platform" 
                             checked={selectedPlatform === platform}
                             onChange={() => setSelectedPlatform(platform)}
                             className="hidden" 
                           />
                           <span className={`text-sm transition-colors ${selectedPlatform === platform ? 'text-white font-bold' : 'text-gray-400 group-hover:text-gaming-neon-blue'}`}>{platform}</span>
                         </label>
                      ))}
                   </div>
                </div>

                {/* Categories (Genre) Filter */}
                <div className="mb-8">
                   <h3 className="text-white font-bold mb-4 text-xs uppercase tracking-widest border-b border-white/10 pb-2">Genre</h3>
                   <div className="space-y-3">
                      <label className="flex items-center space-x-3 cursor-pointer group">
                         <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${selectedCategory === 'all' ? 'border-gaming-neon-blue bg-gaming-neon-blue' : 'border-gray-600 group-hover:border-gaming-neon-blue'}`}>
                            {selectedCategory === 'all' && <div className="w-2 h-2 bg-black rounded-full" />}
                         </div>
                         <input 
                           type="radio" 
                           name="category" 
                           checked={selectedCategory === 'all'}
                           onChange={() => setSelectedCategory('all')}
                           className="hidden" 
                         />
                         <span className={`text-sm transition-colors ${selectedCategory === 'all' ? 'text-white font-bold' : 'text-gray-400 group-hover:text-gaming-neon-blue'}`}>All Genres</span>
                      </label>
                      {CATEGORIES.map(cat => (
                         <label key={cat.id} className="flex items-center space-x-3 cursor-pointer group">
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${selectedCategory === cat.id ? 'border-gaming-neon-blue bg-gaming-neon-blue' : 'border-gray-600 group-hover:border-gaming-neon-blue'}`}>
                                {selectedCategory === cat.id && <div className="w-2 h-2 bg-black rounded-full" />}
                            </div>
                           <input 
                             type="radio" 
                             name="category" 
                             checked={selectedCategory === cat.id}
                             onChange={() => setSelectedCategory(cat.id)}
                             className="hidden" 
                           />
                           <span className={`text-sm transition-colors ${selectedCategory === cat.id ? 'text-white font-bold' : 'text-gray-400 group-hover:text-gaming-neon-blue'}`}>{cat.name}</span>
                         </label>
                      ))}
                   </div>
                </div>

                {/* Price Range Bracket */}
                <div>
                   <h3 className="text-white font-bold mb-4 text-xs uppercase tracking-widest border-b border-white/10 pb-2">Price Bracket</h3>
                   <div className="mb-4 flex items-center justify-between text-sm font-bold bg-black/30 p-2 rounded-xl border border-white/5">
                      <span className="text-gaming-neon-blue">${minPrice}</span>
                      <span className="text-gray-600">-</span>
                      <span className="text-gaming-neon-purple">${maxPrice}</span>
                   </div>
                   
                   <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-1">
                             <label className="text-[10px] text-gray-500 uppercase tracking-wider">Min Price</label>
                        </div>
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          step="5"
                          value={minPrice}
                          onChange={(e) => {
                             const val = Number(e.target.value);
                             if (val <= maxPrice) setMinPrice(val);
                          }}
                          className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-gaming-neon-blue"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                             <label className="text-[10px] text-gray-500 uppercase tracking-wider">Max Price</label>
                        </div>
                         <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          step="5"
                          value={maxPrice}
                          onChange={(e) => {
                             const val = Number(e.target.value);
                             if (val >= minPrice) setMaxPrice(val);
                          }}
                          className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-gaming-neon-purple"
                        />
                      </div>
                   </div>
                </div>
             </div>
          </div>

          {/* Grid */}
          <div className="flex-1">
             <div className="flex justify-between items-center mb-8 bg-gaming-panel p-4 rounded-xl border border-white/5">
                <span className="text-gray-400 text-sm font-mono tracking-wide">{filteredGames.length} TITLES DETECTED</span>
                <div className="flex items-center gap-4">
                   <div className="flex items-center gap-2">
                      <Grid className="w-5 h-5 text-white" />
                      <List className="w-5 h-5 text-gray-600" />
                   </div>
                   <div className="h-6 w-px bg-white/10 mx-2"></div>
                   <select className="bg-transparent text-white text-sm font-bold focus:outline-none cursor-pointer hover:text-gaming-neon-blue">
                      <option className="bg-gaming-dark">Featured</option>
                      <option className="bg-gaming-dark">Price: Low to High</option>
                      <option className="bg-gaming-dark">Price: High to Low</option>
                      <option className="bg-gaming-dark">Rating</option>
                   </select>
                </div>
             </div>

             {filteredGames.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredGames.map(game => (
                    <React.Fragment key={game.id}>
                      <GameCard game={game} />
                    </React.Fragment>
                  ))}
                </div>
             ) : (
                <div className="text-center py-24 glass-panel rounded-3xl animate-fade-in-up">
                   <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gaming-neon-blue/10 mb-4">
                      <Search className="w-8 h-8 text-gaming-neon-blue" />
                   </div>
                   <h3 className="text-2xl text-white font-bold font-display mb-2">NO SIGNALS FOUND</h3>
                   <p className="text-gray-400 max-w-md mx-auto">
                     Your query returned no matching data logs. Try adjusting your range or keyword parameters.
                   </p>
                   <button 
                      onClick={resetFilters} 
                      className="mt-6 px-8 py-3 bg-white/5 hover:bg-white/10 text-gaming-neon-blue hover:text-white font-bold rounded-full transition-all border border-gaming-neon-blue/20 hover:border-gaming-neon-blue"
                   >
                      Clear All Filters
                   </button>
                </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}