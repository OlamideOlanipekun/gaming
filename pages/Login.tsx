import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Lock, Mail, ArrowRight } from 'lucide-react';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    const role = email.includes('admin') ? 'admin' : 'user';
    login(email, role);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gaming-dark flex items-center justify-center relative overflow-hidden">
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2671&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-gaming-neon-blue/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-gaming-neon-purple/20 rounded-full blur-[120px] animate-pulse-slow delay-1000" />

      <div className="glass-panel p-10 rounded-3xl border-t border-white/10 shadow-2xl w-full max-w-md relative z-10">
        <div className="text-center mb-10">
            <h2 className="text-4xl font-display font-black text-white mb-2 tracking-tight">
                {isLogin ? 'SYSTEM LOGIN' : 'NEW PLAYER'}
            </h2>
            <p className="text-gray-400 text-sm tracking-wide uppercase">
                {isLogin ? 'Enter credentials to access the Nexus' : 'Initialize your digital identity'}
            </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="group">
                <label className="block text-xs font-bold text-gaming-neon-blue mb-2 uppercase tracking-wider group-focus-within:text-glow">Email Protocol</label>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 group-focus-within:text-gaming-neon-blue transition-colors" />
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-gaming-neon-blue focus:shadow-[0_0_15px_rgba(0,201,255,0.2)] transition-all"
                        placeholder="agent@nexus.com"
                    />
                </div>
            </div>
            <div className="group">
                <label className="block text-xs font-bold text-gaming-neon-purple mb-2 uppercase tracking-wider group-focus-within:text-glow">Security Key</label>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 group-focus-within:text-gaming-neon-purple transition-colors" />
                    <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-gaming-neon-purple focus:shadow-[0_0_15px_rgba(122,0,255,0.2)] transition-all"
                        placeholder="••••••••"
                    />
                </div>
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-gaming-neon-blue to-gaming-neon-purple hover:from-white hover:to-white hover:text-black text-white font-bold py-4 rounded-full transition-all shadow-[0_0_20px_rgba(0,201,255,0.3)] flex items-center justify-center gap-2 group">
                {isLogin ? 'AUTHENTICATE' : 'INITIALIZE'} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
        </form>

        <div className="mt-8 text-center pt-6 border-t border-white/5">
            <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-gray-400 hover:text-white text-sm font-bold tracking-wider hover:text-glow transition-all"
            >
                {isLogin ? "REQ: NEW_ACCOUNT_CREATION" : "REQ: ACCOUNT_LOGIN"}
            </button>
        </div>
      </div>
    </div>
  );
}