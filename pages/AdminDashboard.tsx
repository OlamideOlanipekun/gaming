import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Navigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, DollarSign, Package, TrendingUp } from 'lucide-react';

// Neon Palette for Charts
const COLORS = ['#00C9FF', '#7A00FF', '#FF007A', '#C5C6C7'];

const data = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 5000 },
  { name: 'Apr', sales: 4500 },
  { name: 'May', sales: 6000 },
  { name: 'Jun', sales: 7500 },
];

const pieData = [
    { name: 'Action RPG', value: 400 },
    { name: 'Strategy', value: 300 },
    { name: 'Shooter', value: 300 },
    { name: 'Sports', value: 200 },
];

export default function AdminDashboard() {
  const { user, games } = useStore();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" />;
  }

  const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="glass-panel p-6 rounded-xl relative overflow-hidden group hover:border-gaming-neon-blue/50 transition-colors">
        <div className={`absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity`}>
            <Icon className="w-16 h-16 text-white" />
        </div>
        <div className="relative z-10">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${color} bg-opacity-20`}>
                 <Icon className={`w-5 h-5 ${color.replace('bg-', 'text-')}`} />
            </div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{title}</p>
            <h3 className="text-3xl font-display font-bold text-white mt-1 group-hover:text-glow transition-all">{value}</h3>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gaming-dark p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h1 className="text-3xl font-display font-black text-white">COMMAND CENTER</h1>
                <p className="text-gray-400 text-sm">System Overview & Analytics</p>
            </div>
            <div className="flex bg-gaming-panel rounded-lg p-1 border border-white/5">
                <button onClick={() => setActiveTab('overview')} className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'overview' ? 'bg-gaming-neon-blue text-black shadow-[0_0_10px_#00C9FF]' : 'text-gray-400 hover:text-white'}`}>OVERVIEW</button>
                <button onClick={() => setActiveTab('games')} className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'games' ? 'bg-gaming-neon-purple text-white shadow-[0_0_10px_#7A00FF]' : 'text-gray-400 hover:text-white'}`}>INVENTORY</button>
            </div>
        </header>

        {activeTab === 'overview' && (
            <div className="animate-fade-in-up">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatCard title="Total Revenue" value="$45,231" icon={DollarSign} color="bg-gaming-neon-blue" />
                    <StatCard title="Active Users" value="1,204" icon={Users} color="bg-gaming-neon-purple" />
                    <StatCard title="Games Live" value={games.length} icon={Package} color="bg-gaming-neon-pink" />
                    <StatCard title="Growth Rate" value="+12.5%" icon={TrendingUp} color="bg-green-400" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="glass-panel p-6 rounded-xl">
                        <h3 className="text-white font-bold mb-6 font-display">REVENUE STREAM</h3>
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#1F2833" vertical={false} />
                                    <XAxis dataKey="name" stroke="#6b7280" axisLine={false} tickLine={false} />
                                    <YAxis stroke="#6b7280" axisLine={false} tickLine={false} />
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: '#0F1626', border: '1px solid #00C9FF', color: '#fff', borderRadius: '8px' }}
                                        cursor={{fill: '#1F2833'}}
                                    />
                                    <Bar dataKey="sales" fill="url(#colorSales)" radius={[4, 4, 0, 0]} />
                                    <defs>
                                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#00C9FF" stopOpacity={0.8}/>
                                            <stop offset="95%" stopColor="#00C9FF" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="glass-panel p-6 rounded-xl">
                        <h3 className="text-white font-bold mb-6 font-display">GENRE DISTRIBUTION</h3>
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: '#0F1626', border: '1px solid #7A00FF', color: '#fff', borderRadius: '8px' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {activeTab === 'games' && (
            <div className="glass-panel rounded-xl overflow-hidden animate-fade-in-up">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-black/40 text-gaming-neon-blue text-xs uppercase font-bold tracking-wider">
                        <tr>
                            <th className="px-6 py-5">Title</th>
                            <th className="px-6 py-5">Platform</th>
                            <th className="px-6 py-5">Price</th>
                            <th className="px-6 py-5">Stock</th>
                            <th className="px-6 py-5 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-gray-300">
                        {games.map(game => (
                            <tr key={game.id} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-4 font-bold text-white group-hover:text-gaming-neon-blue transition-colors">{game.title}</td>
                                <td className="px-6 py-4">
                                    <span className="bg-white/5 px-2 py-1 rounded text-xs">{game.platform}</span>
                                </td>
                                <td className="px-6 py-4">${game.price}</td>
                                <td className="px-6 py-4">
                                    <span className={`${game.stock < 50 ? 'text-red-400' : 'text-green-400'}`}>{game.stock} UNITS</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-white text-sm font-bold border border-white/10 px-3 py-1 rounded hover:border-gaming-neon-purple transition-all">EDIT</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}
      </div>
    </div>
  );
}