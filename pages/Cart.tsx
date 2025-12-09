import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShieldCheck, CreditCard } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, placeOrder, user } = useStore();
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.discountPrice || item.price) * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (!user) {
        navigate('/login');
        return;
    }
    setIsCheckingOut(true);
    setTimeout(() => {
        placeOrder();
        setIsCheckingOut(false);
        setCheckoutComplete(true);
    }, 2000);
  };

  if (checkoutComplete) {
    return (
        <div className="min-h-screen bg-gaming-dark flex items-center justify-center p-4">
            <div className="glass-panel p-10 rounded-3xl border border-gaming-neon-green/30 max-w-md w-full text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-green-500/5"></div>
                <div className="relative z-10">
                    <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                        <ShieldCheck className="w-12 h-12 text-green-400" />
                    </div>
                    <h2 className="text-3xl font-display font-black text-white mb-4">PAYMENT SUCCESSFUL</h2>
                    <p className="text-gray-300 mb-8 font-light">Your digital keys have been encrypted and sent to your email protocol.</p>
                    <button 
                        onClick={() => { setCheckoutComplete(false); navigate('/'); }}
                        className="w-full bg-white text-black font-bold py-4 px-6 rounded-full hover:bg-gaming-neon-blue hover:text-white transition-all tracking-wider"
                    >
                        RETURN TO BASE
                    </button>
                </div>
            </div>
        </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gaming-dark flex flex-col items-center justify-center p-4">
        <div className="w-24 h-24 rounded-full bg-gaming-surface flex items-center justify-center mb-6 animate-float">
            <CreditCard className="w-10 h-10 text-gray-500" />
        </div>
        <h2 className="text-3xl font-display font-bold text-white mb-4">YOUR CART IS EMPTY</h2>
        <Link to="/shop" className="text-gaming-neon-blue hover:text-gaming-neon-purple transition-colors flex items-center gap-2 font-bold tracking-wider">
            INITIATE SHOPPING PROTOCOL <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gaming-dark py-16 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gaming-neon-purple/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-4xl font-display font-black text-white mb-10 flex items-center gap-4">
            <span className="text-gaming-neon-blue">///</span> CART_STATUS <span className="text-gray-600 text-2xl">({cart.length})</span>
        </h1>
        
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Cart Items */}
          <div className="flex-1 space-y-6">
            {cart.map(item => (
              <div key={item.id} className="bg-gaming-panel p-4 rounded-2xl border border-white/5 flex items-center gap-6 hover:border-gaming-neon-blue/30 transition-colors group">
                <img src={item.coverImage} alt={item.title} className="w-24 h-32 object-cover rounded-xl shadow-lg group-hover:scale-105 transition-transform" />
                <div className="flex-1">
                  <h3 className="text-xl font-bold font-display text-white mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm mb-3 font-mono">{item.platform} // DIGITAL_KEY</p>
                  <div className="text-gaming-neon-blue font-bold text-lg drop-shadow-[0_0_5px_rgba(0,201,255,0.4)]">
                    ${(item.discountPrice || item.price).toFixed(2)}
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-4">
                  <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-gaming-neon-pink transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className="flex items-center bg-black/40 rounded-full border border-white/10 overflow-hidden">
                    <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 text-gray-400 hover:text-white hover:bg-white/5 transition-colors">-</button>
                    <span className="text-white px-3 text-sm font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 text-gray-400 hover:text-white hover:bg-white/5 transition-colors">+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:w-[400px]">
            <div className="glass-panel p-8 rounded-3xl border-t border-gaming-neon-blue/20 sticky top-24">
              <h3 className="text-xl font-display font-bold text-white mb-8 tracking-wider">ORDER SUMMARY</h3>
              <div className="space-y-4 mb-8 border-b border-white/10 pb-8 font-mono text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>SUBTOTAL</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>TAX (EST. 8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex justify-between text-white font-bold text-2xl mb-8 font-display">
                <span>TOTAL</span>
                <span className="text-gaming-neon-blue text-glow">${total.toFixed(2)}</span>
              </div>
              <button 
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-gradient-to-r from-gaming-neon-blue to-gaming-neon-purple text-white font-bold py-5 rounded-full transition-all shadow-[0_0_20px_rgba(122,0,255,0.4)] flex items-center justify-center gap-3 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isCheckingOut ? (
                    'PROCESSING TRANSACTION...'
                ) : (
                    <>CONFIRM PURCHASE <ArrowRight className="w-5 h-5" /></>
                )}
              </button>
              <p className="text-center text-gray-600 text-xs mt-4">SECURE ENCRYPTED CHECKOUT</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}