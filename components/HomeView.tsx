
import React from 'react';
import { Play, TrendingUp, BarChart3, Globe, Zap, ArrowRight } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { MOCK_CHART_DATA } from '../constants';

const HomeView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Featured Video Card */}
      <section>
        <div className="aspect-[16/9] md:aspect-[21/9] bg-zinc-900 rounded-[2.5rem] relative overflow-hidden border border-white/5 shadow-2xl group cursor-pointer">
          <img 
            src="https://picsum.photos/seed/strategy/800/450" 
            alt="Strategy" 
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
              <Play className="text-white ml-1 fill-white" size={32} />
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 bg-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-full">Live Now</span>
              <span className="text-sm font-bold text-zinc-300">New Global Strategy 2026</span>
            </div>
            <h2 className="text-3xl font-black leading-tight italic tracking-tighter">BUILDING THE FUTURE OF COMMERCE 🌍</h2>
            <p className="text-zinc-400 text-sm mt-2 max-w-sm">လုပ်ငန်းရှင်များအတွက် အထူးစီစဉ်ထားသော Exclusive Live အစီအစဉ်မှ ကြိုဆိုပါသည်။</p>
          </div>
        </div>
      </section>

      {/* Quick Stats Grid */}
      <section className="grid grid-cols-2 gap-4">
        <div className="glass p-5 rounded-[2rem] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-zinc-800 rounded-2xl"><TrendingUp size={20} className="text-emerald-400" /></div>
            <span className="text-[10px] font-bold text-emerald-400">+12.5%</span>
          </div>
          <div className="mt-6">
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Global Reach</p>
            <p className="text-2xl font-black tracking-tighter">8.4M</p>
          </div>
        </div>
        <div className="glass p-5 rounded-[2rem] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-zinc-800 rounded-2xl"><Zap size={20} className="text-indigo-400" /></div>
            <span className="text-[10px] font-bold text-indigo-400">Stable</span>
          </div>
          <div className="mt-6">
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Growth Index</p>
            <p className="text-2xl font-black tracking-tighter">94.2</p>
          </div>
        </div>
      </section>

      {/* Analytics Chart */}
      <section className="glass p-6 rounded-[2.5rem]">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-lg font-black italic tracking-tighter">ECOSYSTEM GROWTH</h3>
            <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Performance Metrics (2025)</p>
          </div>
          <BarChart3 className="text-zinc-600" />
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={MOCK_CHART_DATA}>
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '12px', fontSize: '12px' }}
                itemStyle={{ color: '#6366f1' }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#6366f1" 
                strokeWidth={4} 
                dot={{ fill: '#6366f1', strokeWidth: 2 }} 
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Recent News */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-[0.3em] pl-2">Latest Insights</h3>
        {[
          { title: "Burmese Startups in 2026", time: "2h ago", icon: Globe },
          { title: "Metaverse Business Models", time: "5h ago", icon: Zap },
        ].map((news, i) => (
          <div key={i} className="glass p-4 rounded-3xl flex items-center gap-4 hover:bg-zinc-800/50 transition-colors cursor-pointer">
            <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center">
              <news.icon size={20} className="text-indigo-400" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-zinc-500 font-bold">{news.time}</p>
              <h4 className="font-bold text-sm">{news.title}</h4>
            </div>
            <ArrowRight size={18} className="text-zinc-600" />
          </div>
        ))}
      </section>
    </div>
  );
};

export default HomeView;
